import redisClient from "../config/redis.js";

const aiRateLimiter = async (req, res, next) => {
  try {
    // User must be logged in
    if (!req.user?._id) {
      return res.status(401).json({
        msg: "Authentication required",
      });
    }

    const userId = req.user._id.toString();
    const dailyLimit = req.user.isPremium ? 10 : 2;

    // One counter per user
    const key = `rate:ai:user:${userId}`;

    const count = await redisClient.eval(
      `
      local current = redis.call("INCR", KEYS[1])
      local ttl = redis.call("TTL", KEYS[1])

      if current == 1 or ttl == -1 then
        redis.call("EXPIRE", KEYS[1], ARGV[1])
      end

      return current
      `,
      {
        keys: [key],
        arguments: [String(24 * 60 * 60)],//24 hrs
      }
    );

    const currentCount = Number(count);

    const ttl = await redisClient.ttl(key);

    // console.log("AI RATE LIMIT:", {
    //   userId,
    //   key,
    //   currentCount,
    //   ttl,
    // });

    const remaining = Math.max(dailyLimit - currentCount, 0);

    res.setHeader("X-RateLimit-Limit", dailyLimit);
    res.setHeader("X-RateLimit-Remaining", remaining);

    // More than the user's daily plan limit
    if (currentCount > dailyLimit) {
      const ttl = await redisClient.ttl(key);

      res.setHeader(
        "Retry-After",
        Math.max(ttl, 0)
      );

      return res.status(429).json({
        msg: req.user.isPremium
          ? "You've reached your daily AI allowance. Please return when your allowance resets."
          : "You've reached your daily AI allowance. Upgrade to Premium for more practice and a better PrepWise experience.",
        code: "DAILY_AI_LIMIT_REACHED",
        upgradeAvailable: !req.user.isPremium,
        retryAfterSeconds: Math.max(ttl, 0),
      });
    }

    next();

  } catch (error) {
    console.error("AI rate limiter error:", error);

    return res.status(503).json({
      msg: "AI usage limit service is temporarily unavailable. Please try again after some time.",
      code: "RATE_LIMITER_UNAVAILABLE",
    });
  }
};

export default aiRateLimiter;
