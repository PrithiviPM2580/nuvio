import { z } from "zod";

export const envSchema = z.object({
	PORT: z.coerce.number().default(3000),
	NODE_ENV: z
		.enum(["development", "production", "test"])
		.default("development"),
	MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
	BETTER_AUTH_SECRET: z.string().min(1, "BETTER_AUTH_SECRET is required"),
	BETTER_AUTH_URL: z.string().url("BETTER_AUTH_URL must be a valid URL"),
	OPENROUTER_API_KEY: z.string().min(1, "OPENROUTER_API_KEY is required"),
	TAVILY_API_KEY: z.string().min(1, "TAVILY_API_KEY is required"),
});

export type EnvSchema = z.infer<typeof envSchema>;
