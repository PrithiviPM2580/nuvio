import Note, { type NoteDocument } from "@/models/note.model";
import type {
	CreateNoteInput,
	DeleteNoteInput,
	GetNoteByIdInput,
	GetNotesInput,
	UpdateNoteInput,
} from "@/schema/note.schema";

export const createNote = async (
	userId: string,
	input: CreateNoteInput["body"],
): Promise<NoteDocument> => {
	return Note.create({
		title: input.title,
		content: input.content,
		userId,
	});
};

export const getNotes = async (
	userId: string,
	input: GetNotesInput["query"],
): Promise<{ notes: NoteDocument[]; total: number; skip: number }> => {
	const { page, limit } = input;

	const skip = (page - 1) * limit;

	const [notes, total] = await Promise.all([
		Note.find({ userId }).sort({ createdAt: -1 }).skip(skip).limit(limit),
		Note.countDocuments({ userId }),
	]);

	return { notes, total, skip };
};

export const getNoteById = async (
	userId: string,
	params: GetNoteByIdInput["params"],
): Promise<NoteDocument | null> => {
	return Note.findOne({ _id: params.id, userId });
};

export const updateNote = async (
	userId: string,
	params: UpdateNoteInput["params"],
	input: UpdateNoteInput["body"],
): Promise<NoteDocument | null> => {
	return Note.findOneAndUpdate(
		{ _id: params.id, userId },
		{ $set: input },
		{ new: true, runValidators: true },
	);
};

export const deleteNote = async (
	userId: string,
	params: DeleteNoteInput["params"],
): Promise<NoteDocument | null> => {
	return Note.findOneAndDelete({ _id: params.id, userId });
};
