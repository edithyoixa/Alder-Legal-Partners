import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const cookieName = "aurelia_admin";
const sessionDurationSeconds = 60 * 60 * 8;

function secret() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("ADMIN_SESSION_SECRET must be at least 32 characters.");
  return value;
}

function signature(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

function secureEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function validateCredentials(username: string, password: string) {
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  return Boolean(expectedUsername && expectedPassword && secureEqual(username, expectedUsername) && secureEqual(password, expectedPassword));
}

export function createSession(username: string) {
  const payload = `${username}.${Date.now() + sessionDurationSeconds * 1000}`;
  return `${Buffer.from(payload).toString("base64url")}.${signature(payload)}`;
}

export async function isAdmin() {
  const value = (await cookies()).get(cookieName)?.value;
  if (!value) return false;
  const [encodedPayload, receivedSignature] = value.split(".");
  if (!encodedPayload || !receivedSignature) return false;
  const payload = Buffer.from(encodedPayload, "base64url").toString();
  const [username, expires] = payload.split(".");
  return Boolean(username && Number(expires) > Date.now() && secureEqual(receivedSignature, signature(payload)));
}

export async function adminActor() {
  const value = (await cookies()).get(cookieName)?.value;
  if (!value || !(await isAdmin())) return null;
  const [encodedPayload] = value.split(".");
  return Buffer.from(encodedPayload, "base64url").toString().split(".")[0] ?? null;
}

export async function setAdminSession(username: string) {
  (await cookies()).set(cookieName, createSession(username), {
    httpOnly: true,
    maxAge: sessionDurationSeconds,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearAdminSession() {
  (await cookies()).set(cookieName, "", { httpOnly: true, maxAge: 0, path: "/" });
}
