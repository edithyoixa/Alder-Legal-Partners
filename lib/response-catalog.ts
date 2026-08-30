import { getRedis } from "@/lib/redis";

export type ResponseTemplate = {
  id: string;
  name: string;
  inquiryType: "general" | "contract" | "nda";
  subject: string;
  body: string;
};

const KEY = "alder:response-catalog";
const defaults: ResponseTemplate[] = [
  { id: "general-received", name: "General inquiry received", inquiryType: "general", subject: "We received your inquiry", body: "Hello {{name}},\n\nThank you for contacting Alder Legal Partners. Our intake team has received your inquiry and will follow up shortly.\n\nBest regards,\nAlder Legal Partners" },
  { id: "contract-review", name: "Contract review next steps", inquiryType: "contract", subject: "Next steps for your contract review", body: "Hello {{name}},\n\nThank you for your contract review inquiry. Please reply with the agreement and any deadlines, and our team will confirm next steps.\n\nBest regards,\nAlder Legal Partners" },
  { id: "nda-review", name: "NDA review next steps", inquiryType: "nda", subject: "Next steps for your NDA review", body: "Hello {{name}},\n\nThank you for your NDA review inquiry. Please reply with the NDA and your requested timeline, and our team will follow up.\n\nBest regards,\nAlder Legal Partners" },
];

export async function readResponseTemplates() {
  const redis = await getRedis();
  if (!redis) throw new Error("Response catalog storage is not configured.");
  const value = await redis.get(KEY);
  if (!value) {
    await redis.set(KEY, JSON.stringify(defaults));
    return defaults;
  }
  const templates = JSON.parse(value) as ResponseTemplate[];
  return Array.isArray(templates) ? templates : defaults;
}

export async function saveResponseTemplate(template: ResponseTemplate) {
  const templates = await readResponseTemplates();
  const updated = templates.map((item) => item.id === template.id ? template : item);
  const redis = await getRedis();
  if (!redis) throw new Error("Response catalog storage is not configured.");
  await redis.set(KEY, JSON.stringify(updated));
}

export function personalize(template: string, name: string) {
  return template.replaceAll("{{name}}", name);
}
