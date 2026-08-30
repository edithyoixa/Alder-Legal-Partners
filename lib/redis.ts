import { createClient, type RedisClientType } from "redis";

let redis: RedisClientType | null = null;
let redisConnection: Promise<RedisClientType> | null = null;

export async function getRedis() {
  if (!process.env.REDIS_URL) return null;
  if (redis?.isReady) return redis;

  if (!redisConnection) {
    redis = createClient({ url: process.env.REDIS_URL });
    redis.on("error", (error) => console.error("Redis error:", error));
    redisConnection = redis.connect().then(() => redis as RedisClientType);
  }

  return redisConnection;
}
