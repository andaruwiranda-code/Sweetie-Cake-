import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

const COOKIE = "sweetie_admin";
function signature() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET harus diisi minimal 32 karakter.");
  return createHmac("sha256", secret).update("sweetie-cakes-admin-v1").digest("hex");
}
export function createAdminToken() { return signature(); }
export function isAdmin(request: NextRequest) {
  try {
    const received = request.cookies.get(COOKIE)?.value ?? "";
    const expected = signature();
    const a = Buffer.from(received);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
  } catch { return false; }
}
export const adminCookieName = COOKIE;
