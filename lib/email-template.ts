export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]!
  ));
}

export function brandedEmail(eyebrow: string, title: string, content: string) {
  return `<!doctype html><html><body style="margin:0;background:#f4f1e8;color:#1f2b2f;font-family:Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:36px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:auto;background:#ffffff;border-radius:20px;overflow:hidden;">
        <tr><td style="background:#16382f;padding:28px 36px;color:#fff;"><div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#d7b56d;">${escapeHtml(eyebrow)}</div><div style="font-size:25px;font-weight:700;margin-top:8px;">Alder Legal Partners</div></td></tr>
        <tr><td style="padding:36px;"><h1 style="margin:0 0 16px;font-size:26px;color:#16382f;">${escapeHtml(title)}</h1>${content}</td></tr>
        <tr><td style="padding:20px 36px;background:#f4f1e8;font-size:12px;color:#58686a;">Alder Legal Partners &middot; Confidential communication</td></tr>
      </table>
    </td></tr></table></body></html>`;
}
