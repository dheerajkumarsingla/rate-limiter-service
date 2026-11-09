import { Limiter } from "./Limiter";
import { SlidingWindowLogLimiter } from "./SlidingWindowLogLimiter";
import { TokenBucketLimiter } from "./TokenBucketLimiter";

export class LimiterFactory {
    public create(configData: any): Limiter {
        const algorithm = configData["algorithm"];
        const algoConfig = configData["algoConfig"];

        switch (algorithm) {
            case "TokenBucket":
                return new TokenBucketLimiter(
                    algoConfig["capacity"],
                    algoConfig["refillRatePerSecond"]
                );
            case "SlidingWindowLog":
                return new SlidingWindowLogLimiter(
                    algoConfig["maxRequests"],
                    algoConfig["windowMs"]
                );
            default:
                throw new Error(`Unknown algorithm: ${algorithm}`);
        }
    }
}