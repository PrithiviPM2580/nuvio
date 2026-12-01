import { Router } from "express";
import chatRouter from "./chat.route";
import noteRouter from "./note.route";

const router = Router();

router.get("/", (_req, res) => {
	res.status(200).json({ message: "Welcome to the API!" });
});

router.get("/health", (_req, res) => {
	res.status(200).json({ status: "OK" });
});

router.use("/api/notes", noteRouter);
router.use("/api/chats", chatRouter);

router.use((_req, res) => {
	res.status(404).json({ error: "Not Found" });
});

export default router;
