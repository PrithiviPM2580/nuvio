import { Router } from "express";
import * as noteController from "@/controllers/note.controller";
import { requireAuth } from "@/middlewares/auth.middleware";
import { noteRateLimiter } from "@/middlewares/rate-limiting.middleware";
import {
	createNoteValidator,
	deleteNoteValidator,
	getNoteByIdValidator,
	getNotesValidator,
	updateNoteValidator,
} from "@/validator/note.validator";

const noteRouter = Router();

noteRouter.get(
	"/",
	requireAuth,
	noteRateLimiter,
	getNotesValidator,
	noteController.getNotes,
);
noteRouter.post(
	"/",
	requireAuth,
	noteRateLimiter,
	createNoteValidator,
	noteController.createNote,
);

noteRouter.get(
	"/:id",
	requireAuth,
	noteRateLimiter,
	getNoteByIdValidator,
	noteController.getNoteById,
);

noteRouter.patch(
	"/:id",
	requireAuth,
	noteRateLimiter,
	updateNoteValidator,
	noteController.updateNote,
);

noteRouter.delete(
	"/:id",
	requireAuth,
	noteRateLimiter,
	deleteNoteValidator,
	noteController.deleteNote,
);

export default noteRouter;
