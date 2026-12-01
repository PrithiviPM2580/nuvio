import { tool } from "ai";
import { z } from "zod";
import Note from "@/models/note.model";

export const createNote = (userId: string) =>
	tool({
		description:
			"Create a note or save the note with the title and content. Use this when the user asks to create, save or make a note.",
		inputSchema: z.object({
			title: z.string().max(255).describe("The title of the note"),
			content: z.string().describe("The content of the note"),
		}),
		execute: async ({ title, content }) => {
			try {
				const note = await Note.create({
					title,
					content,
					userId,
				});

				return {
					success: true,
					message: `Note ${note.title} created successfully with ID: ${note._id}`,
					noteId: note._id.toString(),
					title: note.title,
					content: note.content,
				};
			} catch (error) {
				return {
					success: false,
					message: `Failed to create note.`,
					error: error instanceof Error ? error.message : "Unknown error",
				};
			}
		},
	});
