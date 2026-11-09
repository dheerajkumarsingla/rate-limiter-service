export class RateLimitResult {
    allowed: boolean;
    remaining: number;
    retryAfterMs: number | null;
    
    constructor(allowed: boolean, remaining: number, retryAfterMs: number | null) {
        this.allowed = allowed;
        this.remaining = remaining;
        this.retryAfterMs = retryAfterMs;
    }
    public isAllowed(): boolean {
        return this.allowed;
    }

    public getRemaining(): number {
        return this.remaining;
    }

    public getRetryAfterMs(): number | null {
        return this.retryAfterMs;
    }
}