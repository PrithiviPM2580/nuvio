import status from "http-status";
import type {
	CreateNoteInput,
	DeleteNoteInput,
	GetNoteByIdInput,
	GetNotesInput,
	UpdateNoteInput,
} from "@/schema/note.schema";
import * as noteService from "@/services/note.service";
import type { Controller } from "@/types/index.type";
import { sendResponse } from "@/utils/api-response.util";
import { AppError } from "@/utils/app-error.util";
import type {
	CreateNoteValidator,
	DeleteNoteValidator,
	GetNoteByIdValidator,
	GetNotesValidator,
	UpdateNoteValidator,
} from "@/validator/note.validator";

export const createNote: Controller<CreateNoteValidator> = async (req, res) => {
	const userId = req.auth?.user.id;

	if (!userId) {
		throw AppError.unAuthorized("User not authorized to create note");
	}

	const note = await noteService.createNote(userId, req.body);

	sendResponse<CreateNoteInput["res"]["data"]>(res, {
		statusCode: status.CREATED,
		message: "Note created successfully",
		data: note,
	});
};

export const getNotes: Controller<GetNotesValidator> = async (req, res) => {
	const userId = req.auth?.user.id;

	if (!userId) {
		throw AppError.unAuthorized("User not authorized to get notes");
	}

	const notes = await noteService.getNotes(userId, req.query);

	sendResponse<GetNotesInput["res"]["data"]>(res, {
		statusCode: status.OK,
		message: "Notes fetched successfully",
		data: notes,
	});
};

export const getNoteById: Controller<GetNoteByIdValidator> = async (
	req,
	res,
) => {
	const userId = req.auth?.user.id;

	if (!userId) {
		throw AppError.unAuthorized("User not authorized to get note");
	}

	const note = await noteService.getNoteById(userId, req.params);

	sendResponse<GetNoteByIdInput["res"]["data"]>(res, {
		statusCode: status.OK,
		message: "Note fetched successfully",
		data: note,
	});
};

export const updateNote: Controller<UpdateNoteValidator> = async (req, res) => {
	const userId = req.auth?.user.id;

	if (!userId) {
		throw AppError.unAuthorized("User not authorized to update note");
	}

	const note = await noteService.updateNote(userId, req.params, req.body);

	sendResponse<UpdateNoteInput["res"]["data"]>(res, {
		statusCode: status.OK,
		message: "Note updated successfully",
		data: note,
	});
};

export const deleteNote: Controller<DeleteNoteValidator> = async (req, res) => {
	const userId = req.auth?.user.id;

	if (!userId) {
		throw AppError.unAuthorized("User not authorized to delete note");
	}

	await noteService.deleteNote(userId, req.params);

	sendResponse<DeleteNoteInput["res"]>(res, {
		statusCode: status.OK,
		message: "Note deleted successfully",
	});
};
