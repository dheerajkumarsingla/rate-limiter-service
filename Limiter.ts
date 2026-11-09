import { RateLimitResult } from "./RateLimiterResult";

export interface Limiter {
    allow(clientId: string): RateLimitResult;
}