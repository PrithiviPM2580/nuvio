import type { Request } from "express";
import { ipKeyGenerator, type Options, rateLimit } from "express-rate-limit";
import { ENV } from "@/config/env.config";

const keyGenerator = (req: Request) => {
	if (req.auth?.user.id) {
		return `user:${req.auth.user.id}`;
	}

	return `ip:${ipKeyGenerator(req.ip ?? "")}`;
};

const rateLimitOptions = {
	standardHeaders: "draft-7",
	legacyHeaders: false,
	keyGenerator,
	message: {
		statusCode: 429,
		errorCode: "TOO_MANY_REQUESTS",
		message: "Too many requests, please try again later.",
	},
} satisfies Partial<Options>;

export const noteRateLimiter = rateLimit({
	...rateLimitOptions,
	windowMs: 15 * 60 * 1000,
	limit: 100,
	skip: () => ENV.NODE_ENV === "development",
});

export const chatRateLimiter = rateLimit({
	...rateLimitOptions,
	windowMs: 60 * 1000,
	limit: 10,
	skip: () => ENV.NODE_ENV === "development",
});
