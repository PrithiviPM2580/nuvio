import express, { type Application } from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";

const app: Application = express();

app.use(morgan("dev"));
app.use(helmet());
app.use(cors({ origin: "*" }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

export default app;
