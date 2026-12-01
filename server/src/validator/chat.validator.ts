import { validateRequest } from "@/middlewares/validate-request.middleware";
import {
	createChatSchema,
	getChatByIdSchema,
	getChatsSchema,
} from "@/schema/chat.schema";

export const createChatValidator = validateRequest(createChatSchema);
export const getChatsValidator = validateRequest(getChatsSchema);
export const getChatByIdValidator = validateRequest(getChatByIdSchema);

export type CreateChatValidator = typeof createChatValidator;
export type GetChatsValidator = typeof getChatsValidator;
export type GetChatByIdValidator = typeof getChatByIdValidator;
