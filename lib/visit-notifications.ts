import { createHash } from "crypto";
import { Resend } from "resend";
import { getRedis } from "@/lib/redis";
import { brandedEmail, escapeHtml } from "@/lib/email-template";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const VISITOR_TTL_SECONDS = 60 * 10;

function visitorKey(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return `alder:visitor:${createHash("sha256").update(ip).digest("hex")}`;
}

export async function notifyOfVisit(request: Request, pathname: string) {
  const from = process.env.EMAIL_FROM;
  const to = process.env.VISIT_NOTIFICATION_EMAIL;
  const redis = await getRedis();

  if (!resend || !from || !to || !redis) {
    throw new Error("Visit notification is not configured.");
  }

  const isNewVisitor = await redis.set(visitorKey(request), "1", {
    NX: true,
    EX: VISITOR_TTL_SECONDS,
  });
  if (isNewVisitor !== "OK") return false;

  const response = await resend.emails.send({
    from,
    to: [to],
    subject: "New visitor on Alder Legal Partners",
    text: `A new visitor opened ${pathname} on alderlegalpartners.com.`,
    html: brandedEmail(
      "Live site activity",
      "A new visitor arrived",
      `<p style="margin:0;font-size:16px;line-height:1.6;">A visitor opened <strong>${escapeHtml(pathname)}</strong>.</p><p style="margin:20px 0 0;font-size:14px;color:#58686a;">This alert contains no personally identifying visitor information.</p>`
    ),
  });
  if (response.error) {
    throw new Error(response.error.message || "Failed to send visit notification.");
  }

  return true;
}
