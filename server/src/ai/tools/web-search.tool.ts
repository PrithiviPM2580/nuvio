import { tool } from "ai";
import { z } from "zod";
import { tavilyClient } from "@/lib/tavily.lib";

export const webSearch = () =>
	tool({
		description:
			"Search the web for the current information. Use when you need up-to-date info or when user asks to search the internet.",
		inputSchema: z.object({
			query: z
				.string()
				.describe("The search query to find information on the web"),
		}),
		execute: async ({ query }) => {
			try {
				const response = await tavilyClient.search(query, {
					includeAnswer: true,
					includeFavicon: true,
					includeImages: false,
					maxResults: 3,
				});

				const results = response.results.map((result) => ({
					url: result.url,
					title: result.title,
					content: result.rawContent,
					favicon: result.favicon,
				}));

				return {
					success: true,
					query,
					results,
					responseTime: response.responseTime,
				};
			} catch (error) {
				return {
					success: false,
					message: "Web search failed",
					error: error instanceof Error ? error.message : "Unknown error",
				};
			}
		},
	});
