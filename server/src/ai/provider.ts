import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { ENV } from "@/config/env.config";

export const openRouter = createOpenRouter({
	apiKey: ENV.OPENROUTER_API_KEY,
});
