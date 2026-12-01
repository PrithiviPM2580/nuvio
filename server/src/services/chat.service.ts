import {
	convertToModelMessages,
	stepCountIs,
	streamText,
	type UIMessage,
	type UIMessagePart,
} from "ai";
import { getSystemPrompt } from "@/ai/prompts";
import { openRouter } from "@/ai/provider";
import { createNote } from "@/ai/tools/create-note.tool";
import { extractUrl } from "@/ai/tools/extract-url.tool";
import { searchNote } from "@/ai/tools/search-note.tool";
import { webSearch } from "@/ai/tools/web-search.tool";
import { generateTitleForUserMessage } from "@/ai/util";
import * as chatRepository from "@/repositories/chat.repository";
import * as messageRepository from "@/repositories/message.repository";
import type { CreateChatInput, GetChatByIdInput } from "@/schema/chat.schema";
import { AppError } from "@/utils/app-error.util";
import { serialize } from "@/utils/serialize.util";

export const sendMessage = async (
	userId: string,
	input: CreateChatInput["body"],
) => {
	let chat = await chatRepository.getChat(userId, input.id);

	if (!chat) {
		const existingChat = await chatRepository.getChatById(input.id);

		if (existingChat) {
			throw AppError.forbidden("Chat already exists for another user");
		}
		const title = await generateTitleForUserMessage({ message: input.message });
		chat = await chatRepository.createChat(userId, input.id, title);
	}

	const messagesFromDB = await messageRepository.getMessages(input.id);

	const mapUIMessages: UIMessage[] = messagesFromDB.map((m) => ({
		id: m._id.toString(),
		role: m.role,
		parts: m.parts as UIMessagePart<any, any>[],
		metadata: {
			createdAt: m.createdAt,
		},
	}));

	const newUIMessages = [...mapUIMessages, input.message];

	const modelMessages = await convertToModelMessages(newUIMessages);

	await messageRepository.createMessage({
		id: input.message.id,
		role: "user",
		parts: input.message.parts,
		chatId: input.id,
	});

	const result = streamText({
		model: openRouter.chat("gpt-4o-mini"),
		instructions: getSystemPrompt(input.selectedToolName),
		messages: modelMessages,
		stopWhen: stepCountIs(5),
		tools: {
			createNote: createNote(userId),
			searchNote: searchNote(userId),
			webSearch: webSearch(),
			extractUrl: extractUrl(),
		},
		toolChoice: "auto",
		onError: (error) => {
			console.error("Error in streamText:", error);
		},
	});

	return result;
};

export const getChats = async (userId: string) => {
	const chats = await chatRepository.getChats(userId);

	if (!chats) {
		throw AppError.notFound("No chats found for the user");
	}

	return serialize(chats);
};

export const getChatById = async (
	userId: string,
	input: GetChatByIdInput["params"],
) => {
	const chat = await chatRepository.getChat(userId, input.id);

	if (!chat) {
		throw AppError.notFound("Chat not found");
	}

	const messages = await messageRepository.getMessages(input.id);

	const uiMessage: UIMessage[] = messages.map((m) => ({
		id: m._id.toString(),
		role: m.role,
		parts: m.parts as UIMessagePart<any, any>[],
		metadata: {
			createdAt: m.createdAt,
		},
	}));

	const chatWithMessages = {
		...chat,
		messages: uiMessage,
	};

	return serialize(chatWithMessages);
};
