import { type HydratedDocument, model, Schema, type Types } from "mongoose";

export type MessageRole = "user" | "assistant" | "system";

export interface IMessage {
	role: MessageRole;
	parts: unknown[];
	chatId: Types.ObjectId;
	createdAt: Date;
	updatedAt: Date;
}

export type MessageDocument = HydratedDocument<IMessage>;

const messageSchema = new Schema<IMessage>(
	{
		role: {
			type: String,
			enum: ["user", "assistant", "system"],
			required: true,
		},
		parts: {
			type: [Schema.Types.Mixed],
			required: true,
		},

		chatId: {
			type: Schema.Types.ObjectId,
			ref: "Chat",
			required: true,
		},
	},
	{
		timestamps: true,
	},
);

messageSchema.set("toJSON", {
	transform: (_doc, ret) => {
		const { __v, ...rest } = ret;
		return rest;
	},
});

messageSchema.index({ chatId: 1 });

const Message = model<IMessage>("Message", messageSchema);

export default Message;
