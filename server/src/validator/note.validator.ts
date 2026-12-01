import { validateRequest } from "@/middlewares/validate-request.middleware";
import {
	createNoteSchema,
	deleteNoteSchema,
	getNoteByIdSchema,
	getNotesSchema,
	updateNoteSchema,
} from "@/schema/note.schema";

export const createNoteValidator = validateRequest(createNoteSchema);
export const getNotesValidator = validateRequest(getNotesSchema);
export const getNoteByIdValidator = validateRequest(getNoteByIdSchema);
export const updateNoteValidator = validateRequest(updateNoteSchema);
export const deleteNoteValidator = validateRequest(deleteNoteSchema);

export type CreateNoteValidator = typeof createNoteValidator;
export type GetNotesValidator = typeof getNotesValidator;
export type GetNoteByIdValidator = typeof getNoteByIdValidator;
export type UpdateNoteValidator = typeof updateNoteValidator;
export type DeleteNoteValidator = typeof deleteNoteValidator;
