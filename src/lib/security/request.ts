import "server-only";

import { createHash } from "crypto";
import { NextRequest } from "next/server";

export function getClientIp(request: NextRequest | Request) {
  const headers = request.headers;
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return headers.get("x-real-ip") || headers.get("cf-connecting-ip") || "unknown";
}

export function hashIp(ip: string) {
  const salt = process.env.SUPABASE_SERVICE_ROLE_KEY?.slice(0, 16) ?? "coplok";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export function getUserAgent(request: NextRequest | Request) {
  return request.headers.get("user-agent")?.slice(0, 500) ?? null;
}

export function isHoneypotTriggered(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}
