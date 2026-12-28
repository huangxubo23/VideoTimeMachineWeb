import { z } from "zod";
import { prisma } from "@/lib/server/db";
import { ApiError, handler, json, preflight, readJson } from "@/lib/server/http";
import {
  CODE_MAX_PER_HOUR,
  CODE_RESEND_COOLDOWN_MS,
  CODE_TTL_MS,
  emailSchema,
  generateCode,
  hashCode,
  langSchema,
} from "@/lib/server/auth";
import { sendCodeEmail } from "@/lib/server/mail";

export const runtime = "nodejs";

const bodySchema = z.object({
  email: emailSchema,
  purpose: z.enum(["register", "reset"]),
  lang: langSchema.optional(),
});

/** POST /api/auth/send-code — email a 6-digit code for sign-up or password reset. */
export const POST = handler(async (req: Request) => {
  const { email, purpose, lang = "zh-CN" } = bodySchema.parse(await readJson(req));

  const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  if (purpose === "register" && existing) {
    throw new ApiError("email_taken", 409, "This email is already registered");
  }
  if (purpose === "reset" && !existing) {
    throw new ApiError("email_not_found", 404, "No account found for this email");
  }

  const now = Date.now();
  const recent = await prisma.emailCode.findMany({
    where: { email, createdAt: { gte: new Date(now - 3600_000) } },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });
  const last = recent[0]?.createdAt.getTime();
  if (last && now - last < CODE_RESEND_COOLDOWN_MS) {
    const retryAfter = Math.ceil((CODE_RESEND_COOLDOWN_MS - (now - last)) / 1000);
    throw new ApiError("rate_limited", 429, "Please wait before requesting another code", {
      retryAfter,
    });
  }
  if (recent.length >= CODE_MAX_PER_HOUR) {
    throw new ApiError("rate_limited", 429, "Too many codes requested, try again later", {
      retryAfter: 3600,
    });
  }

  const code = generateCode();
  const record = await prisma.emailCode.create({
    data: {
      email,
      purpose,
      codeHash: hashCode(email, code),
      expiresAt: new Date(now + CODE_TTL_MS),
    },
  });

  try {
    await sendCodeEmail(email, code, purpose, lang);
  } catch (e) {
    console.error("[send-code] mail failed", e);
    // Don't let a failed send count against the cooldown.
    await prisma.emailCode.delete({ where: { id: record.id } }).catch(() => undefined);
    throw new ApiError("mail_failed", 502, "Failed to send email, please try again later");
  }

  return json({ ok: true, cooldown: CODE_RESEND_COOLDOWN_MS / 1000 });
});

export const OPTIONS = preflight;
