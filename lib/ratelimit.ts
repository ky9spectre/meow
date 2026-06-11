import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { env } from './env';

const isRedisConfigured = env.UPSTASH_REDIS_REST_URL && 
  env.UPSTASH_REDIS_REST_URL !== 'https://mock-redis.upstash.io' &&
  env.UPSTASH_REDIS_REST_TOKEN && 
  env.UPSTASH_REDIS_REST_TOKEN !== 'mock_redis_token';

const redis = isRedisConfigured
  ? new Redis({
      url: env.UPSTASH_REDIS_REST_URL!,
      token: env.UPSTASH_REDIS_REST_TOKEN!,
    })
  : null;

export const contactRateLimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(3, '1 h'),
      analytics: true,
      prefix: 'ratelimit:contact',
    })
  : null;

export const loginRateLimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, '15 m'),
      analytics: true,
      prefix: 'ratelimit:login',
    })
  : null;

export const apiRateLimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(100, '1 m'),
      analytics: true,
      prefix: 'ratelimit:api',
    })
  : null;

export async function checkRateLimit(
  rateLimit: Ratelimit | null,
  identifier: string
): Promise<{ success: boolean; limit: number; remaining: number; reset: number }> {
  if (!rateLimit) {
    return {
      success: true,
      limit: 100,
      remaining: 99,
      reset: Date.now() + 60000,
    };
  }
  const result = await rateLimit.limit(identifier);
  return {
    success: result.success,
    limit: result.limit,
    remaining: result.remaining,
    reset: result.reset,
  };
}

export async function incrementFailedLogin(email: string): Promise<number> {
  if (!redis) return 0;
  const key = `login:failed:${email}`;
  const count = await redis.incr(key);
  if (count === 1) {
    await redis.expire(key, 15 * 60);
  }
  return count;
}

export async function resetFailedLogin(email: string): Promise<void> {
  if (!redis) return;
  await redis.del(`login:failed:${email}`);
}

export async function isLockedOut(email: string): Promise<boolean> {
  if (!redis) return false;
  const count = await redis.get(`login:failed:${email}`);
  return (count as number) >= 5;
}

export async function lockoutUser(email: string): Promise<void> {
  if (!redis) return;
  await redis.set(`login:lockout:${email}`, '1', { ex: 15 * 60 });
}