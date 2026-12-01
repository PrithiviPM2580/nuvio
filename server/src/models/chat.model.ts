import { type HydratedDocument, model, Schema, type Types } from "mongoose";

export interface IChat {
	title: string;
	userId: Types.ObjectId;
	messages: Types.ObjectId[];
	createdAt: Date;
	updatedAt: Date;
}

export type ChatDocument = HydratedDocument<IChat>;

const chatSchema = new Schema<IChat>(
	{
		title: {
			type: String,
			required: true,
			trim: true,
		},
		userId: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		messages: [
			{
				type: Schema.Types.ObjectId,
				ref: "Message",
			},
		],
	},
	{
		timestamps: true,
	},
);

chatSchema.set("toJSON", {
	transform: (_doc, ret) => {
		const { __v, ...rest } = ret;
		return rest;
	},
});

chatSchema.index({ userId: 1 });

const Chat = model<IChat>("Chat", chatSchema);

export default Chat;
