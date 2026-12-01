import { z } from "zod";
import type { InferSchemas } from "zod-express-validator";

export const noteSchema = z.object({
	_id: z.string(),
	title: z.string().trim().min(1, { message: "Title is required" }),
	content: z.string().trim().min(1, { message: "Content is required" }),
	userId: z.string(),
	createdAt: z.iso.datetime(),
	updatedAt: z.iso.datetime(),
});

export const noteParamsSchema = z.object({
	id: z.string().trim().min(1, { message: "Note ID is required" }),
});

export const createNoteSchema = {
	body: z.object({
		title: z.string().trim().min(1, { message: "Title is required" }),
		content: z.string().trim().min(1, { message: "Content is required" }),
	}),
	res: z.object({
		success: z.boolean(),
		message: z.string(),
		data: noteSchema,
	}),
};

export const getNotesSchema = {
	query: z.object({
		page: z.coerce.number().int().min(1).default(1),
		limit: z.coerce.number().int().min(1).max(100).default(10),
	}),

	res: z.object({
		success: z.boolean(),
		message: z.string(),
		data: z.object({
			notes: z.array(noteSchema),
			total: z.number(),
			skip: z.number(),
			totalPages: z.number(),
		}),
	}),
};

export const getNoteByIdSchema = {
	params: noteParamsSchema,
	res: z.object({
		success: z.boolean(),
		message: z.string(),
		data: noteSchema,
	}),
};

export const updateNoteSchema = {
	body: z.object({
		title: z
			.string()
			.trim()
			.min(1, { message: "Title is required" })
			.optional(),
		content: z
			.string()
			.trim()
			.min(1, { message: "Content is required" })
			.optional(),
	}),
	params: noteParamsSchema,
	res: z.object({
		success: z.boolean(),
		message: z.string(),
		data: noteSchema,
	}),
};

export const deleteNoteSchema = {
	params: noteParamsSchema,
	res: z.object({
		success: z.boolean(),
		message: z.string(),
	}),
};

export type NoteSchema = z.infer<typeof noteSchema>;
export type CreateNoteInput = InferSchemas<typeof createNoteSchema>;
export type GetNotesInput = InferSchemas<typeof getNotesSchema>;
export type GetNoteByIdInput = InferSchemas<typeof getNoteByIdSchema>;
export type UpdateNoteInput = InferSchemas<typeof updateNoteSchema>;
export type DeleteNoteInput = InferSchemas<typeof deleteNoteSchema>;
