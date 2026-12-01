import { tool } from "ai";
import { z } from "zod";
import { tavilyClient } from "@/lib/tavily.lib";

export const extractUrl = () =>
	tool({
		description:
			"Extract content from one or more URLs. Use this to retrieve , summarize or analyze page content. Return structured data per page including URL, title, content and favicon.",
		inputSchema: z.object({
			urls: z
				.array(z.url().describe("The URLs to extract content from"))
				.describe("The URLs to extract content from"),
		}),
		execute: async ({ urls }) => {
			try {
				const response = await tavilyClient.extract(urls, {
					includeFavicon: true,
					includeImages: false,
					topic: "general",
					format: "markdown",
					extractDepth: "basic",
				});

				const results = response.results.map((result) => ({
					url: result.url,
					content: result.rawContent,
					favicon: result.favicon,
				}));

				return {
					success: true,
					urls,
					results,
					responseTime: response.responseTime,
				};
			} catch (error) {
				return {
					success: false,
					message: "Extract url content failed",
					error: error instanceof Error ? error.message : "Unknown error",
				};
			}
		},
	});
