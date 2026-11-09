import { Limiter } from "./Limiter";
import { RateLimitResult } from "./RateLimiterResult";
import { LimiterFactory } from "./LimiterFactory";

export class RateLimiter {
  private readonly limiters: Map<string, Limiter> = new Map();
  private readonly defaultLimiter: Limiter;

  constructor(configs: Array<{ endpoint: string; algorithm: string; algoConfig?: Record<string, any> }>, 
                defaultConfig: { algorithm: string; algoConfig?: Record<string, any> }) {
    const factory = new LimiterFactory();
    for (const config of configs) {
      const endpoint = config.endpoint;
      if (!endpoint) {
        continue;
      }
      this.limiters.set(endpoint, factory.create(config));
    }
    this.defaultLimiter = factory.create(defaultConfig);
  }

  public allow(clientId: string, endpoint: string): RateLimitResult {
    const limiter = this.limiters.get(endpoint) ?? this.defaultLimiter;
    return limiter.allow(clientId);
  }
}