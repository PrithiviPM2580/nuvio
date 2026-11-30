import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import express, { type Application } from "express";
import helmet from "helmet";
import morgan from "morgan";
import { auth } from "@/lib/auth.lib";
import { globalError } from "@/middlewares/global-error.middleware";

const app: Application = express();

app.all("/api/auth/{*splat}", toNodeHandler(auth));

app.use(morgan("dev"));
app.use(helmet());
app.use(cors({ origin: "*" }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(globalError);

export default app;
