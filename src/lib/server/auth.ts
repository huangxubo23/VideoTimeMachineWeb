import "server-only";
import { createHash, randomInt, timingSafeEqual } from "node:crypto";
import bcrypt from "bcryptjs";
import { jwtVerify, SignJWT } from "jose";
import { z } from "zod";
import type { User } from "@prisma/client";
import { prisma } from "./db";
import { ApiError } from "./http";

/** 100 hours gifted to every newly registered account. */
export const SIGNUP_BONUS_SECONDS = 100 * 3600;
export const CODE_TTL_MS = 10 * 60 * 1000;
export const CODE_RESEND_COOLDOWN_MS = 60 * 1000;
export const CODE_MAX_PER_HOUR = 10;
export const CODE_MAX_ATTEMPTS = 5;
const TOKEN_TTL = "30d";

// ---------- validation ----------
export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(254)
  .email("Invalid email address");
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(64, "Password must be at most 64 characters");
export const codeSchema = z.string().trim().regex(/^\d{6}$/, "Code must be 6 digits");
export const langSchema = z.enum(["zh-CN", "en"]).catch("zh-CN");

// ---------- passwords / codes ----------
export const hashPassword = (pw: string) => bcrypt.hash(pw, 10);
export const verifyPassword = (pw: string, hash: string) => bcrypt.compare(pw, hash);

export function generateCode(): string {
  return String(randomInt(0, 1_000_000)).padStart(6, "0");
}

function secretBytes(): Uint8Array {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET is missing or too short");
  return new TextEncoder().encode(s);
}

/** Codes are low-entropy, so hash with the server secret (HMAC-like) rather than plain SHA. */
export function hashCode(email: string, code: string): string {
  return createHash("sha256")
    .update(`${process.env.AUTH_SECRET}:${email}:${code}`)
    .digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  const ab = Buffer.from(a, "hex");
  const bb = Buffer.from(b, "hex");
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/**
 * Validate and consume the latest code for (email, purpose).
 * Throws ApiError on any failure; increments the attempt counter on mismatch.
 */
export async function consumeCode(
  email: string,
  purpose: "register" | "reset",
  code: string
): Promise<void> {
  const record = await prisma.emailCode.findFirst({
    where: { email, purpose, consumedAt: null },
    orderBy: { createdAt: "desc" },
  });
  if (!record) throw new ApiError("code_invalid", 400, "Verification code is invalid");
  if (record.expiresAt.getTime() < Date.now()) {
    throw new ApiError("code_expired", 400, "Verification code has expired");
  }
  if (record.attempts >= CODE_MAX_ATTEMPTS) {
    throw new ApiError("code_too_many_attempts", 429, "Too many attempts, request a new code");
  }
  if (!safeEqualHex(record.codeHash, hashCode(email, code))) {
    await prisma.emailCode.update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } },
    });
    throw new ApiError("code_invalid", 400, "Verification code is invalid");
  }
  // Conditional update guards against two concurrent requests consuming the same code.
  const { count } = await prisma.emailCode.updateMany({
    where: { id: record.id, consumedAt: null },
    data: { consumedAt: new Date() },
  });
  if (count === 0) throw new ApiError("code_invalid", 400, "Verification code is invalid");
}

// ---------- tokens ----------
export async function signToken(user: Pick<User, "id" | "tokenVersion">): Promise<string> {
  return new SignJWT({ tv: user.tokenVersion })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(TOKEN_TTL)
    .sign(secretBytes());
}

/** Resolve the Bearer token on a request to a live user, or throw 401. */
export async function requireUser(req: Request): Promise<User> {
  const header = req.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) throw new ApiError("unauthorized", 401, "Missing token");
  let sub: string | undefined;
  let tv: unknown;
  try {
    const { payload } = await jwtVerify(token, secretBytes(), { algorithms: ["HS256"] });
    sub = payload.sub;
    tv = payload.tv;
  } catch {
    throw new ApiError("unauthorized", 401, "Invalid or expired token");
  }
  const user = sub ? await prisma.user.findUnique({ where: { id: sub } }) : null;
  if (!user || user.tokenVersion !== tv) {
    throw new ApiError("unauthorized", 401, "Session is no longer valid");
  }
  return user;
}

/** Public shape returned to clients — never leaks the password hash. */
export function publicUser(user: User) {
  return {
    id: user.id,
    email: user.email,
    balanceSeconds: user.balanceSeconds,
    createdAt: user.createdAt.toISOString(),
    lastLoginAt: user.lastLoginAt?.toISOString() ?? null,
  };
}
