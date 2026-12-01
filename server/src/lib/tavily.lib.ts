import { tavily } from "@tavily/core";
import { ENV } from "@/config/env.config";

export const tavilyClient = tavily({
	apiKey: ENV.TAVILY_API_KEY,
});
