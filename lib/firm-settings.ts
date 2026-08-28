import fs from "fs/promises";
import path from "path";
import { firm } from "@/lib/data";

export type FirmSettings = {
  phone: string;
};

const STORE_PATH = path.join(process.cwd(), "lib", "firm-settings.json");

async function ensureStore() {
  try {
    await fs.access(STORE_PATH);
  } catch {
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify({ phone: firm.phone }, null, 2), "utf8");
  }
}

export async function readFirmSettings(): Promise<FirmSettings> {
  await ensureStore();
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const data = JSON.parse(raw) as Partial<FirmSettings>;
    if (typeof data.phone === "string" && data.phone.trim()) {
      return { phone: data.phone.trim() };
    }
  } catch {
    // Fall back to the source default when the settings file is unavailable.
  }

  return { phone: firm.phone };
}

export async function writeFirmSettings(settings: FirmSettings) {
  await ensureStore();
  await fs.writeFile(STORE_PATH, JSON.stringify(settings, null, 2), "utf8");
}

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
