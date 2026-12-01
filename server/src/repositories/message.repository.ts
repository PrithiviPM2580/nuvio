import type { UIMessage } from "ai";
import Message, { type MessageRole } from "@/models/messaage.model";

export const getMessages = async (chatId: string) => {
	return Message.find({ chatId }).sort({ createdAt: -1 });
};

export const createMessage = async (input: {
	id: string;
	role: MessageRole;
	parts: unknown[];
	chatId: string;
}) => {
	return Message.create({
		_id: input.id,
		role: input.role,
		parts: input.parts,
		chatId: input.chatId,
	});
};

export const saveMessages = async (chatId: string, messages: UIMessage[]) => {
	if (!messages.length) return;

	return Message.bulkWrite(
		messages.map((message) => ({
			updateOne: {
				filter: { _id: message.id },
				update: {
					$setOnInsert: {
						_id: message.id,
						chatId,
						role: message.role,
						parts: message.parts,
						createdAt: new Date(),
						updatedAt: new Date(),
					},
				},
				upsert: true,
			},
		})),
	);
};
