import { validateRequest } from "@/middlewares/validate-request.middleware";
import { createChatSchema } from "@/schema/chat.schema";

export const createChatValidator = validateRequest(createChatSchema);

export type CreateChatValidator = typeof createChatValidator;
