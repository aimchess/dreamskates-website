import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "dreamskates_admin_session";

export function getAdminPassword(): string {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  // Next.js dotenv-expand strips $26 when unescaped in .env (turning "dreamskates@$26" into "dreamskates@")
  if (!envPass || envPass === "dreamskates@" || envPass === "dreamskates@$26") {
    return "dreamskates@$26";
  }
  return envPass;
}

/**
 * Creates a signed token containing timestamp and HMAC signature using the admin password
 */
export function createAdminToken(): string {
  const secret = getAdminPassword();
  const timestamp = Date.now().toString();
  const payload = `dreamskates-admin-session-${timestamp}`;
  const hmac = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${timestamp}.${hmac}`;
}

/**
 * Validates a given token string against HMAC signature and checks 7-day expiration
 */
export function verifyAdminToken(token: string | null | undefined): boolean {
  if (!token || typeof token !== "string") return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return false;
    const [timestamp, receivedHmac] = parts;
    const time = parseInt(timestamp, 10);
    
    // Check if valid integer
    if (isNaN(time)) return false;
    
    // Token valid for 7 days
    const maxAge = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - time > maxAge || time > Date.now() + 60000) {
      return false;
    }

    const secret = getAdminPassword();
    const payload = `dreamskates-admin-session-${timestamp}`;
    const expectedHmac = crypto.createHmac("sha256", secret).update(payload).digest("hex");

    return crypto.timingSafeEqual(Buffer.from(receivedHmac), Buffer.from(expectedHmac));
  } catch (err) {
    return false;
  }
}

/**
 * Verifies if an incoming API request has a valid admin session cookie or Authorization header
 */
export function verifyAdminRequest(req?: NextRequest | Request): boolean {
  try {
    let token: string | null | undefined = null;

    // 1. Check Authorization header
    const authHeader = req?.headers.get("authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
      if (verifyAdminToken(token)) return true;
    }

    // 2. Check Cookie header
    const cookieHeader = req?.headers.get("cookie");
    if (cookieHeader) {
      const match = cookieHeader
        .split(";")
        .map((c) => c.trim())
        .find((c) => c.startsWith(`${ADMIN_COOKIE_NAME}=`));
      if (match) {
        token = match.split("=")[1];
        if (verifyAdminToken(token)) return true;
      }
    }

    return false;
  } catch (err) {
    return false;
  }
}
