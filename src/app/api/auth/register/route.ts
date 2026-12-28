import { Prisma } from "@prisma/client";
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
  SIGNUP_BONUS_SECONDS,
} from "@/lib/server/auth";

export const runtime = "nodejs";

const bodySchema = z.object({
  email: emailSchema,
  code: codeSchema,
  password: passwordSchema,
});

/** POST /api/auth/register — verify the emailed code, create the account, gift 100 hours. */
export const POST = handler(async (req: Request) => {
  const { email, code, password } = bodySchema.parse(await readJson(req));

  if (await prisma.user.findUnique({ where: { email }, select: { id: true } })) {
    throw new ApiError("email_taken", 409, "This email is already registered");
  }
  await consumeCode(email, "register", code);

  const passwordHash = await hashPassword(password);
  let user;
  try {
    user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        balanceSeconds: SIGNUP_BONUS_SECONDS,
        lastLoginAt: new Date(),
        balanceLogs: { create: { deltaSeconds: SIGNUP_BONUS_SECONDS, reason: "signup_bonus" } },
      },
    });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      throw new ApiError("email_taken", 409, "This email is already registered");
    }
    throw e;
  }

  return json({ token: await signToken(user), user: publicUser(user) }, 201);
});

export const OPTIONS = preflight;
