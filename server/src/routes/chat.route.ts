import { Router } from "express";
import * as chatController from "@/controllers/chat.controller";
import { requireAuth } from "@/middlewares/auth.middleware";
import { chatRateLimiter } from "@/middlewares/rate-limiting.middleware";
import {
	createChatValidator,
	getChatByIdValidator,
	getChatsValidator,
} from "@/validator/chat.validator";

const chatRouter = Router();

chatRouter.post(
	"/",
	requireAuth,
	chatRateLimiter,
	createChatValidator,
	chatController.createChat,
);

chatRouter.get(
	"/",
	requireAuth,
	chatRateLimiter,
	getChatsValidator,
	chatController.getChats,
);

chatRouter.get(
	"/:id",
	requireAuth,
	chatRateLimiter,
	getChatByIdValidator,
	chatController.getChatById,
);

export default chatRouter;
