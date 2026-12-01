import * as noteRepository from "@/repositories/note.repository";
import type {
	CreateNoteInput,
	GetNoteByIdInput,
	GetNotesInput,
	NoteSchema,
} from "@/schema/note.schema";
import { serialize } from "@/utils/serialize.util";

export const createNote = async (
	userId: string,
	input: CreateNoteInput["body"],
): Promise<NoteSchema> => {
	const { title, content } = input;

	const note = await noteRepository.createNote(userId, { title, content });

	return serialize(note);
};

export const getNotes = async (
	userId: string,
	input: GetNotesInput["query"],
): Promise<{
	notes: NoteSchema[];
	total: number;
	skip: number;
	totalPages: number;
}> => {
	const { notes, skip, total } = await noteRepository.getNotes(userId, input);
	const totalPages = Math.ceil(total / input.limit);

	return {
		notes: serialize(notes),
		total,
		skip,
		totalPages,
	};
};

export const getNoteById = async (
	userId: string,
	params: GetNoteByIdInput["params"],
): Promise<NoteSchema> => {
	const note = await noteRepository.getNoteById(userId, params);

	if (!note) {
		throw new Error("Note not found");
	}

	return serialize(note);
};
