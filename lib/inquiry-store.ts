import fs from "fs/promises";
import path from "path";
import { getRedis } from "@/lib/redis";

export type InquiryType = "general" | "contract" | "nda";
export type InquiryStatus = "pending" | "approved" | "rejected" | "invoice_sent";

export type InquiryRecord = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  inquiryType: InquiryType | "general";
  timeline: string;
  signerName: string;
  signatureMethod: string;
  message: string;
  createdAt: string;
  status: InquiryStatus;
  billingModel: string;
  suggestedFee: string;
  adminNote: string;
};

const STORE_PATH = path.join(process.cwd(), "lib", "inquiry-store.json");
const REDIS_KEY = "alder:inquiries";

const DEFAULT_RECORDS: InquiryRecord[] = [];

export function suggestBilling(inquiryType: InquiryType | string) {
  switch (inquiryType) {
    case "contract":
      return { billingModel: "Fixed-fee review", suggestedFee: "$1,250" };
    case "nda":
      return { billingModel: "Fixed-fee NDA review", suggestedFee: "$750" };
    default:
      return { billingModel: "Consultation & retainer", suggestedFee: "$450" };
  }
}

async function ensureStore() {
  try {
    await fs.access(STORE_PATH);
  } catch {
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(DEFAULT_RECORDS, null, 2), "utf8");
  }
}

export async function readInquiries(): Promise<InquiryRecord[]> {
  const redis = await getRedis();
  if (redis) {
    const value = await redis.get(REDIS_KEY);
    if (!value) return [];
    const data = JSON.parse(value) as InquiryRecord[];
    return Array.isArray(data) ? data : [];
  }
  await ensureStore();
  const raw = await fs.readFile(STORE_PATH, "utf8");
  try {
    const data = JSON.parse(raw) as InquiryRecord[];
    if (!Array.isArray(data) || data.length === 0) {
      return DEFAULT_RECORDS;
    }
    return data;
  } catch {
    return DEFAULT_RECORDS;
  }
}

export async function writeInquiries(inquiries: InquiryRecord[]) {
  const redis = await getRedis();
  if (redis) {
    await redis.set(REDIS_KEY, JSON.stringify(inquiries));
    return;
  }
  await ensureStore();
  await fs.writeFile(STORE_PATH, JSON.stringify(inquiries, null, 2), "utf8");
}

export async function addInquiry(entry: Omit<InquiryRecord, "id" | "createdAt" | "status" | "billingModel" | "suggestedFee" | "adminNote">) {
  const inquiries = await readInquiries();
  const billing = suggestBilling(entry.inquiryType);
  const nextItem: InquiryRecord = {
    ...entry,
    id: `inq-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "pending",
    billingModel: billing.billingModel,
    suggestedFee: billing.suggestedFee,
    adminNote: "Pending partner approval",
  };

  const updated = [nextItem, ...inquiries];
  await writeInquiries(updated);
  return nextItem;
}

export async function updateInquiryStatus(id: string, action: "approve" | "reject" | "invoice") {
  const inquiries = await readInquiries();
  const updated: InquiryRecord[] = inquiries.map((item): InquiryRecord => {
    if (item.id !== id) return item;

    if (action === "approve") {
      return {
        ...item,
        status: "approved",
        adminNote: "Approved by admin — retainer ready",
      };
    }

    if (action === "invoice") {
      return {
        ...item,
        status: "invoice_sent",
        adminNote: "Invoice generated and sent to client",
      };
    }

    return {
      ...item,
      status: "rejected",
      adminNote: "Rejected by admin — no billing action initiated",
    };
  });

  await writeInquiries(updated);
  return updated;
}
