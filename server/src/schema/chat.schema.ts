import type { UIMessage } from "ai";
import { z } from "zod";
import type { InferSchemas } from "zod-express-validator";
import type { ChatModel } from "@/ai/models";

export const chatSchema = z.object({
	_id: z.string(),
	title: z.string(),
	userId: z.string(),
	messages: z.array(z.string()),
	createdAt: z.iso.datetime(),
	updatedAt: z.iso.datetime(),
});

export const createChatSchema = {
	body: z.object({
		id: z.string(),
		message: z.custom<UIMessage>(),
		selectedModelId: z.string() as z.ZodType<ChatModel["id"]>,
		selectedToolName: z.string().nullable(),
	}),
};

export const getChatsSchema = {
	res: z.object({
		success: z.boolean(),
		message: z.string(),
		data: z.array(chatSchema),
	}),
};

export const getChatByIdSchema = {
	params: z.object({
		id: z.string(),
	}),
	res: z.object({
		success: z.boolean(),
		message: z.string(),
		data: chatSchema,
	}),
};

export type CreateChatInput = InferSchemas<typeof createChatSchema>;
export type GetChatsInput = InferSchemas<typeof getChatsSchema>;
export type GetChatByIdInput = InferSchemas<typeof getChatByIdSchema>;
