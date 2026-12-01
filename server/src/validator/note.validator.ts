import { validateRequest } from "@/middlewares/validate-request.middleware";
import { createNoteSchema, getNotesSchema } from "@/schema/note.schema";

export const createNoteValidator = validateRequest(createNoteSchema);
export const getNotesValidator = validateRequest(getNotesSchema);

export type CreateNoteValidator = typeof createNoteValidator;
export type GetNotesValidator = typeof getNotesValidator;
