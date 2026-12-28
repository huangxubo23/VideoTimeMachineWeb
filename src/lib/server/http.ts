import "server-only";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

/**
 * The desktop app (Tauri webview: http://tauri.localhost, tauri://localhost, dev
 * http://127.0.0.1:1420) calls these APIs cross-origin. Auth uses a Bearer token
 * (no cookies), so a wildcard origin is safe.
 */
export const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
};

export type ApiErrorCode =
  | "invalid_input"
  | "email_taken"
  | "email_not_found"
  | "invalid_credentials"
  | "code_invalid"
  | "code_expired"
  | "code_too_many_attempts"
  | "rate_limited"
  | "unauthorized"
  | "mail_failed"
  | "server_error";

export class ApiError extends Error {
  constructor(
    public code: ApiErrorCode,
    public status: number,
    message?: string,
    public extra?: Record<string, unknown>
  ) {
    super(message ?? code);
  }
}

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { ...CORS_HEADERS, "Cache-Control": "no-store" },
  });
}

export function preflight() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

/** Wrap a route handler with uniform error → JSON mapping. */
export function handler<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (e) {
      if (e instanceof ApiError) {
        return json({ error: e.code, message: e.message, ...e.extra }, e.status);
      }
      if (e instanceof ZodError) {
        return json(
          { error: "invalid_input", message: e.issues[0]?.message ?? "Invalid input" },
          400
        );
      }
      console.error("[api] unhandled error", e);
      return json({ error: "server_error", message: "Internal server error" }, 500);
    }
  };
}

export async function readJson(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    throw new ApiError("invalid_input", 400, "Body must be JSON");
  }
}
