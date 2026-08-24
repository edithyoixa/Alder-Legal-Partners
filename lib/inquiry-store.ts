import fs from "fs/promises";
import path from "path";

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

const DEFAULT_RECORDS: InquiryRecord[] = [
  {
    id: "inq-1001",
    name: "Olivia Martin",
    company: "North Harbor Labs",
    email: "olivia@northharborlabs.com",
    phone: "+1 (415) 555-0141",
    inquiryType: "contract",
    timeline: "Need review within 10 days",
    signerName: "Olivia Martin",
    signatureMethod: "electronic",
    message:
      "We are reviewing a SaaS reseller agreement and need a risk review before execution. We would prefer a fast turnaround and electronic signature capability.",
    createdAt: "2026-08-12T09:30:00.000Z",
    status: "pending",
    billingModel: "Fixed-fee review",
    suggestedFee: "$1,250",
    adminNote: "Awaiting partner approval",
  },
  {
    id: "inq-1002",
    name: "Daniel Brooks",
    company: "Summit Transit",
    email: "daniel@summittransit.co",
    phone: "+1 (212) 555-0190",
    inquiryType: "nda",
    timeline: "Confidential review before meeting this week",
    signerName: "Daniel Brooks",
    signatureMethod: "docusign",
    message:
      "We need an NDA reviewed before a vendor meeting and would prefer an electronic sign-off process.",
    createdAt: "2026-08-13T14:15:00.000Z",
    status: "approved",
    billingModel: "Fixed-fee NDA review",
    suggestedFee: "$750",
    adminNote: "Approved for document review",
  },
];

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
