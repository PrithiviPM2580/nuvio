import type { TypedRequestHandler } from "zod-express-validator";
import type { ERROR_CODE } from "@/utils/constants.util";

export type Controller<T> = TypedRequestHandler<T>;
export type ErrorCode = (typeof ERROR_CODE)[keyof typeof ERROR_CODE];
