import { handler, json, preflight } from "@/lib/server/http";
import { publicUser, requireUser } from "@/lib/server/auth";

export const runtime = "nodejs";

/** GET /api/auth/me — current user profile and remaining quota. */
export const GET = handler(async (req: Request) => {
  const user = await requireUser(req);
  return json({ user: publicUser(user) });
});

export const OPTIONS = preflight;
