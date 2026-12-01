import type { ChatDocument } from "@/models/chat.model";
import Chat from "@/models/chat.model";

export const getChat = async (
	userId: string,
	chatId: string,
): Promise<ChatDocument | null> => {
	return Chat.findOne({
		_id: chatId,
		userId,
	});
};

export const createChat = async (
	userId: string,
	chatId: string,
	title: string,
) => {
	return Chat.create({
		_id: chatId,
		title,
		userId,
	});
};

export const getChatById = async (chatId: string) => {
	return Chat.findById(chatId);
};

export const getChats = async (userId: string) => {
	return Chat.find({ userId }).sort({ createdAt: -1 });
};
