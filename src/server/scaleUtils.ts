import type { IncomingMessage } from "node:http";

const UPSTASH_URL = (process.env.UPSTASH_REDIS_REST_URL || "").trim();
const UPSTASH_TOKEN = (process.env.UPSTASH_REDIS_REST_TOKEN || "").trim();

export function hasSharedRedis(): boolean {
  return Boolean(UPSTASH_URL && UPSTASH_TOKEN);
}

export async function redisGet<T>(key: string): Promise<T | null> {
  if (!hasSharedRedis()) return null;
  try {
    const res = await fetch(`${UPSTASH_URL}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` },
      signal: AbortSignal.timeout(1200),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: string | null };
    if (!json.result) return null;
    return JSON.parse(json.result) as T;
  } catch {
    return null;
  }
}

export async function redisSet(key: string, value: unknown, ttlSec: number): Promise<void> {
  if (!hasSharedRedis()) return;
  try {
    await fetch(`${UPSTASH_URL}/set/${encodeURIComponent(key)}/${encodeURIComponent(JSON.stringify(value))}/EX/${ttlSec}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` },
      signal: AbortSignal.timeout(1200),
    });
  } catch {
    // non-fatal
  }
}

export function getClientIp(req: IncomingMessage): string {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) return fwd.split(",")[0].trim();
  if (Array.isArray(fwd) && fwd[0]) return fwd[0].split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

const localRateBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  limit = 15,
  windowMs = 60_000
): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  // Periodic pruning to prevent unbounded memory growth
  if (localRateBuckets.size > 2000) {
    for (const [k, v] of localRateBuckets) {
      if (v.resetAt <= now) localRateBuckets.delete(k);
    }
  }

  const bucket = localRateBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    localRateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSec: 0 };
  }

  if (bucket.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { allowed: true, remaining: limit - bucket.count, retryAfterSec: 0 };
}
