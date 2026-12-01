import * as noteRepository from "@/repositories/note.repository";
import type {
	CreateNoteInput,
	DeleteNoteInput,
	GetNoteByIdInput,
	GetNotesInput,
	NoteSchema,
	UpdateNoteInput,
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

export const updateNote = async (
	userId: string,
	params: UpdateNoteInput["params"],
	input: UpdateNoteInput["body"],
): Promise<NoteSchema> => {
	const note = await noteRepository.updateNote(userId, params, input);

	if (!note) {
		throw new Error("Note not found");
	}

	return serialize(note);
};

export const deleteNote = async (
	userId: string,
	params: DeleteNoteInput["params"],
): Promise<void> => {
	const note = await noteRepository.deleteNote(userId, params);

	if (!note) {
		throw new Error("Note not found");
	}
};
