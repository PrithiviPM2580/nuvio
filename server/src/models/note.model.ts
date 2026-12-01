import { type HydratedDocument, model, Schema, type Types } from "mongoose";

export interface INote {
	title: string;
	content: string;
	userId: Types.ObjectId;
	createdAt: Date;
	updatedAt: Date;
}

export type NoteDocument = HydratedDocument<INote>;

const noteSchema = new Schema<INote>(
	{
		title: {
			type: String,
			required: true,
			trim: true,
		},
		content: {
			type: String,
			required: true,
			trim: true,
		},
		userId: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
	},
	{
		timestamps: true,
	},
);

noteSchema.set("toJSON", {
	transform: (_doc, ret) => {
		const { __v, ...rest } = ret;
		return rest;
	},
});

noteSchema.index({ userId: 1 });

const Note = model<INote>("Note", noteSchema);

export default Note;
