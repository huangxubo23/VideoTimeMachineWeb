// E2E smoke test for the auth API against a running server (default http://localhost:3100).
// Inserts a known verification code directly into the DB, so no inbox access is needed,
// and deletes the test user afterwards.
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";

const BASE = process.env.BASE || "http://localhost:3100";
const prisma = new PrismaClient();
const email = `vtm-selftest-${Date.now()}@example.com`;
const hash = (code) =>
  createHash("sha256").update(`${process.env.AUTH_SECRET}:${email}:${code}`).digest("hex");

async function call(path, body, token) {
  const res = await fetch(BASE + path, {
    method: body ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      Origin: "http://tauri.localhost",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, cors: res.headers.get("access-control-allow-origin"), data };
}
const plant = (purpose, code) =>
  prisma.emailCode.create({
    data: { email, purpose, codeHash: hash(code), expiresAt: new Date(Date.now() + 600_000) },
  });

let failed = 0;
const check = (name, cond, extra) => {
  console.log(`${cond ? "PASS" : "FAIL"}  ${name}`, cond ? "" : JSON.stringify(extra));
  if (!cond) failed++;
};

try {
  const pre = await fetch(BASE + "/api/auth/login", { method: "OPTIONS" });
  check("CORS preflight 204", pre.status === 204 && pre.headers.get("access-control-allow-origin") === "*");

  let r = await call("/api/auth/register", { email, code: "000000", password: "Passw0rd!" });
  check("register without code rejected", r.status === 400 && r.data?.error === "code_invalid", r);

  await plant("register", "123456");
  r = await call("/api/auth/register", { email, code: "111111", password: "Passw0rd!" });
  check("wrong code rejected", r.data?.error === "code_invalid", r);
  r = await call("/api/auth/register", { email, code: "123456", password: "short" });
  check("weak password rejected", r.data?.error === "invalid_input", r);
  r = await call("/api/auth/register", { email, code: "123456", password: "Passw0rd!" });
  check("register ok + 100h bonus", r.status === 201 && r.data?.user?.balanceSeconds === 360000 && r.cors === "*", r);
  const token1 = r.data?.token;

  r = await call("/api/auth/register", { email, code: "123456", password: "Passw0rd!" });
  check("duplicate register rejected", r.data?.error === "email_taken", r);
  r = await call("/api/auth/send-code", { email, purpose: "register" });
  check("send-code for taken email rejected", r.data?.error === "email_taken", r);

  r = await call("/api/auth/login", { email, password: "wrong-pass" });
  check("bad password rejected", r.status === 401 && r.data?.error === "invalid_credentials", r);
  r = await call("/api/auth/login", { email: email.toUpperCase(), password: "Passw0rd!" });
  check("login ok (case-insensitive email)", r.status === 200 && !!r.data?.token, r);

  r = await call("/api/auth/me", null, token1);
  check("me ok", r.status === 200 && r.data?.user?.email === email && !("passwordHash" in (r.data?.user ?? {})), r);
  r = await call("/api/auth/me", null, "garbage");
  check("me rejects bad token", r.status === 401, r);

  await plant("reset", "654321");
  r = await call("/api/auth/reset-password", { email, code: "654321", password: "NewPassw0rd!" });
  check("reset ok", r.status === 200 && !!r.data?.token, r);
  const token2 = r.data?.token;
  r = await call("/api/auth/me", null, token1);
  check("old token revoked after reset", r.status === 401, r);
  r = await call("/api/auth/me", null, token2);
  check("new token works", r.status === 200, r);
  r = await call("/api/auth/login", { email, password: "NewPassw0rd!" });
  check("login with new password", r.status === 200, r);

  const logs = await prisma.balanceLog.findMany({ where: { user: { email } } });
  check("signup_bonus logged", logs.length === 1 && logs[0].reason === "signup_bonus" && logs[0].deltaSeconds === 360000, logs);
} finally {
  await prisma.user.deleteMany({ where: { email } });
  await prisma.emailCode.deleteMany({ where: { email } });
  await prisma.$disconnect();
}
console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
