import { RateLimiter } from "./RateLimiter";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const RateLimiterIns = new RateLimiter([
        {
            endpoint: '/search', 
            algorithm: "SlidingWindowLog", 
            algoConfig: { maxRequests: 5, windowMs: 10000  }
        },
        {
            endpoint: "/update",
            algorithm: "TokenBucket",
            algoConfig: { capacity: 2, refillRatePerSecond: 1 }
        }
    ], 
    { 
        algorithm: "SlidingWindowLog", algoConfig: { maxRequests: 5, windowMs: 10000 } 
    }
);

const main = async () => {
    console.log(RateLimiterIns.allow('client1', '/search'));
    console.log(RateLimiterIns.allow('client1', '/search'));
    console.log(RateLimiterIns.allow('client1', '/search'));
    console.log(RateLimiterIns.allow('client1', '/search'));
    console.log(RateLimiterIns.allow('client1', '/search'));
    console.log(RateLimiterIns.allow('client1', '/search'));
    await sleep(10000);
    console.log(RateLimiterIns.allow('client1', '/search'));
    console.log(RateLimiterIns.allow('client1', '/search'));
    console.log(RateLimiterIns.allow('client1', '/search'));
    await sleep(10000);
    console.log(RateLimiterIns.allow('client1', '/update'));
    console.log(RateLimiterIns.allow('client1', '/update'));
    console.log(RateLimiterIns.allow('client1', '/update'));
    await sleep(1000);
    console.log(RateLimiterIns.allow('client1', '/update'));
    console.log(RateLimiterIns.allow('client1', '/update'));
    await sleep(1000);
    console.log(RateLimiterIns.allow('client1', '/update'));
}
main();