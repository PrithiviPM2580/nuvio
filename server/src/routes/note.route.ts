import { Router } from "express";
import * as noteController from "@/controllers/note.controller";
import { requireAuth } from "@/middlewares/auth.middleware";
import { noteRateLimiter } from "@/middlewares/rate-limiting.middleware";
import {
	createNoteValidator,
	getNotesValidator,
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

export default noteRouter;
