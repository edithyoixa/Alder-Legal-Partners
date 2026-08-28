import fs from "fs/promises";
import path from "path";
import { createClient, type RedisClientType } from "redis";
import { firm } from "@/lib/data";

export type FirmSettings = {
  phone: string;
};

const STORE_PATH = path.join(process.cwd(), "lib", "firm-settings.json");
const SETTINGS_KEY = "alder:firm-settings";
let redis: RedisClientType | null = null;
let redisConnection: Promise<RedisClientType> | null = null;

async function getRedis() {
  if (!process.env.REDIS_URL) return null;
  if (redis?.isReady) return redis;
  if (!redisConnection) {
    redis = createClient({ url: process.env.REDIS_URL });
    redis.on("error", (error) => console.error("Firm settings Redis error:", error));
    redisConnection = redis.connect().then(() => redis as RedisClientType);
  }
  return redisConnection;
}

async function ensureStore() {
  try {
    await fs.access(STORE_PATH);
  } catch {
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify({ phone: firm.phone }, null, 2), "utf8");
  }
}

export async function readFirmSettings(): Promise<FirmSettings> {
  const redisClient = await getRedis();
  if (redisClient) {
    const settings = await redisClient.get(SETTINGS_KEY);
    const parsed = settings ? JSON.parse(settings) as Partial<FirmSettings> : null;
    if (parsed?.phone?.trim()) return { phone: parsed.phone.trim() };
    return { phone: firm.phone };
  }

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
  const redisClient = await getRedis();
  if (redisClient) {
    await redisClient.set(SETTINGS_KEY, JSON.stringify(settings));
    return;
  }

  await ensureStore();
  await fs.writeFile(STORE_PATH, JSON.stringify(settings, null, 2), "utf8");
}

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
