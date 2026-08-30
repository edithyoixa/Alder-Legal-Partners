import { createHmac, timingSafeEqual } from "crypto";

const SESSION_DURATION_SECONDS = 60 * 60 * 8;

function sessionSecret() {
  return process.env.ADMIN_SESSION_SECRET;
}

export function isAdminConfigured() {
  return Boolean(
    process.env.ADMIN_USERNAME &&
      process.env.ADMIN_PASSWORD &&
      sessionSecret()
  );
}

function sign(value: string) {
  return createHmac("sha256", sessionSecret()!).update(value).digest("base64url");
}

function matches(left: string, right: string) {
  const leftValue = Buffer.from(left);
  const rightValue = Buffer.from(right);
  return leftValue.length === rightValue.length && timingSafeEqual(leftValue, rightValue);
}

export function isValidAdminCredential(username: string, password: string) {
  if (!isAdminConfigured()) return false;
  return (
    matches(username, process.env.ADMIN_USERNAME!) &&
    matches(password, process.env.ADMIN_PASSWORD!)
  );
}

export function createAdminSession() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS;
  const payload = String(expiresAt);
  return { value: `${payload}.${sign(payload)}`, expiresAt };
}

export function isValidAdminSession(value?: string) {
  if (!value || !isAdminConfigured()) return false;

  const [expiresAt, signature, ...extra] = value.split(".");
  if (extra.length || !expiresAt || !signature || !/^\d+$/.test(expiresAt)) {
    return false;
  }

  return (
    Number(expiresAt) > Math.floor(Date.now() / 1000) &&
    matches(signature, sign(expiresAt))
  );
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const forwardedProtocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol = forwardedProtocol || new URL(request.url).protocol.slice(0, -1);

  return Boolean(origin && host && origin === `${protocol}://${host}`);
}
