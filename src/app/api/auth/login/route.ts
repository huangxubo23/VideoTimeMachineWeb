import { z } from "zod";
import { prisma } from "@/lib/server/db";
import { ApiError, handler, json, preflight, readJson } from "@/lib/server/http";
import bcrypt from "bcryptjs";
import { emailSchema, publicUser, signToken, verifyPassword } from "@/lib/server/auth";

export const runtime = "nodejs";

const bodySchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128),
});

// Constant-time-ish path for unknown emails so response timing doesn't reveal accounts.
const DUMMY_HASH = bcrypt.hashSync("vtm-dummy-password", 10);

/** POST /api/auth/login — email + password → token. */
export const POST = handler(async (req: Request) => {
  const { email, password } = bodySchema.parse(await readJson(req));

  const user = await prisma.user.findUnique({ where: { email } });
  const ok = await verifyPassword(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !ok) {
    throw new ApiError("invalid_credentials", 401, "Incorrect email or password");
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });
  return json({ token: await signToken(updated), user: publicUser(updated) });
});

export const OPTIONS = preflight;
