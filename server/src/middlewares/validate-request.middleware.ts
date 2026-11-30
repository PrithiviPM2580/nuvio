import status from "http-status";
import { type Schemas, validate } from "zod-express-validator";
import { ERROR_CODE } from "@/utils/constants.util";
import { formatError } from "@/utils/index.util";

export const validateRequest = <T extends Schemas>(schemas: T) => {
	return validate(schemas, ({ bodyError, paramsError, queryError }, res) => {
		const error = bodyError ?? paramsError ?? queryError;

		if (!error) {
			throw new Error("Validation error is undefined");
		}

		return res.status(status.BAD_REQUEST).json({
			message: "Validation Error",
			errorCode: ERROR_CODE.VALIDATION_ERROR,
			errors: formatError(error.issues),
		});
	});
};
