import { z } from "zod";
import { prisma } from "@/lib/server/db";
import { ApiError, handler, json, preflight, readJson } from "@/lib/server/http";
import {
  codeSchema,
  consumeCode,
  emailSchema,
  hashPassword,
  passwordSchema,
  publicUser,
  signToken,
} from "@/lib/server/auth";

export const runtime = "nodejs";

const bodySchema = z.object({
  email: emailSchema,
  code: codeSchema,
  password: passwordSchema,
});

/** POST /api/auth/reset-password — verify code, set new password, revoke old tokens. */
export const POST = handler(async (req: Request) => {
  const { email, code, password } = bodySchema.parse(await readJson(req));

  const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  if (!user) throw new ApiError("email_not_found", 404, "No account found for this email");
  await consumeCode(email, "reset", code);

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash: await hashPassword(password),
      tokenVersion: { increment: 1 },
      lastLoginAt: new Date(),
    },
  });
  return json({ token: await signToken(updated), user: publicUser(updated) });
});

export const OPTIONS = preflight;
