import cors from "cors";
import express, { type Application } from "express";
import helmet from "helmet";
import morgan from "morgan";

const app: Application = express();

app.use(morgan("dev"));
app.use(helmet());
app.use(cors({ origin: "*" }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

export default app;
