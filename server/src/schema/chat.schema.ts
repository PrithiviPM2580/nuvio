import type { UIMessage } from "ai";
import { z } from "zod";
import type { InferSchemas } from "zod-express-validator";
import type { ChatModel } from "@/ai/models";

export const createChatSchema = {
	body: z.object({
		id: z.string(),
		message: z.custom<UIMessage>(),
		selectedModelId: z.string() as z.ZodType<ChatModel["id"]>,
		selectedToolName: z.string().nullable(),
	}),
};

export type CreateChatInput = InferSchemas<typeof createChatSchema>;
