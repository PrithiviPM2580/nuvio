import type { Response } from "express";
import status from "http-status";

interface ApiResponse<T> {
	message: string;
	data?: T;
	statusCode?: number;
}

export const sendResponse = <T>(
	res: Response,
	{ statusCode = status.OK, message, data }: ApiResponse<T>,
) => {
	return res.status(statusCode).json({
		success: true,
		message,
		data,
	});
};
