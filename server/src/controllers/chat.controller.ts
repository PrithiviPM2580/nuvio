import { pipeUIMessageStreamToResponse, toUIMessageStream } from "ai";
import * as chatService from "@/services/chat.service";
import type { Controller } from "@/types/index.type";
import { AppError } from "@/utils/app-error.util";
import type { CreateChatValidator } from "@/validator/chat.validator";

export const createChat: Controller<CreateChatValidator> = async (req, res) => {
	const userId = req.auth?.user.id;

	if (!userId) {
		throw AppError.unAuthorized("User not authorized to create chat");
	}

	const result = await chatService.sendMessage(userId, req.body);

	await pipeUIMessageStreamToResponse({
		response: res,
		stream: toUIMessageStream({ stream: result.stream }),
	});
};
