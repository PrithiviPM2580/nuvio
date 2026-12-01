import { pipeUIMessageStreamToResponse, toUIMessageStream } from "ai";
import { status } from "http-status";
import * as messageRepository from "@/repositories/message.repository";
import type { GetChatsInput } from "@/schema/chat.schema";
import * as chatService from "@/services/chat.service";
import type { Controller } from "@/types/index.type";
import { sendResponse } from "@/utils/api-response.util";
import { AppError } from "@/utils/app-error.util";
import type {
  CreateChatValidator,
  GetChatByIdValidator,
  GetChatsValidator,
} from "@/validator/chat.validator";

export const createChat: Controller<CreateChatValidator> = async (req, res) => {
  const userId = req.auth?.user.id;

  if (!userId) {
    throw AppError.unAuthorized("User not authorized to create chat");
  }

  const result = await chatService.sendMessage(userId, req.body);

  await pipeUIMessageStreamToResponse({
    response: res,
    stream: toUIMessageStream({
      stream: result.stream,
      onEnd: async ({ messages }) => {
        await messageRepository.saveMessages(req.body.id, messages);
      },
    }),
  });
};

export const getChats: Controller<GetChatsValidator> = async (req, res) => {
  const userId = req.auth?.user.id;

  if (!userId) {
    throw AppError.unAuthorized("User not authorized to get chats");
  }

  const chats = await chatService.getChats(userId);

  sendResponse<GetChatsInput["res"]["data"]>(res, {
    statusCode: status.OK,
    message: "Chats fetched successfully",
    data: chats,
  });
};

export const getChatById: Controller<GetChatByIdValidator> = async (
  req,
  res,
) => {
  const userId = req.auth?.user.id;

  if (!userId) {
    throw AppError.unAuthorized("User not authorized to get chat");
  }

  const chat = await chatService.getChatById(userId, req.params);

  sendResponse(res, {
    statusCode: status.OK,
    message: "Chat fetched successfully",
    data: chat,
  });
};
