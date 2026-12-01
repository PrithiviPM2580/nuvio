import { tool } from "ai";
import { z } from "zod";
import Note from "@/models/note.model";

export const searchNote = (userId: string) =>
	tool({
		description:
			"Search through the user's notes by keywords in title or content. Use this when the user asks to find or search or lookup notes.",
		inputSchema: z.object({
			query: z.string().describe("The search query to find notes"),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe("The maximum number of notes to return"),
		}),
		execute: async ({ query, limit = 10 }) => {
			try {
				const notes = await Note.find({
					userId,
					$or: [
						{ title: { $regex: query, $options: "i" } },
						{ content: { $regex: query, $options: "i" } },
					],
				})
					.sort({ createdAt: -1 })
					.limit(limit)
					.select("title content createdAt");

				const serializedNotes = notes.map((note) => ({
					id: note._id.toString(),
					title: note.title,
					content: note.content,
					createdAt: note.createdAt,
				}));

				return {
					success: true,
					message: `Found ${notes.length} notes matching the query "${query}".`,
					notes: serializedNotes,
				};
			} catch (error) {
				return {
					success: false,
					message: "Failed to search notes.",
					error: error instanceof Error ? error.message : "Unknown error",
				};
			}
		},
	});
