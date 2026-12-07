import { getRedisConnection } from "@/lib/queue/connection";

interface RateLimiter {
  isLimited(key: string): Promise<boolean>;
}

class InMemoryRateLimiter implements RateLimiter {
  private requests = new Map<string, { count: number; resetAt: number }>();
  constructor(private limit: number, private windowMs: number) {}

  async isLimited(key: string): Promise<boolean> {
    const now = Date.now();
    const current = this.requests.get(key);

    if (current && current.resetAt > now && current.count >= this.limit) {
      return true;
    }

    const newCount = current && current.resetAt > now ? current.count + 1 : 1;
    const newResetAt = current && current.resetAt > now ? current.resetAt : now + this.windowMs;

    this.requests.set(key, { count: newCount, resetAt: newResetAt });
    return false;
  }
}

class RedisRateLimiter implements RateLimiter {
  constructor(private limit: number, private windowMs: number) {}

  async isLimited(key: string): Promise<boolean> {
    const redisKey = `rate-limit:${key}`;
    const current = await getRedisConnection().incr(redisKey);
    if (current === 1) {
      await getRedisConnection().pexpire(redisKey, this.windowMs);
    }
    return current > this.limit;
  }
}

export const otpRequestLimiter: RateLimiter = process.env.REDIS_URL
  ? new RedisRateLimiter(3, 60 * 1000) // 1 dakikada 3 istek
  : new InMemoryRateLimiter(3, 60 * 1000);