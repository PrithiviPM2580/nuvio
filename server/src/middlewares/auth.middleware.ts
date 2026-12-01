import { fromNodeHeaders } from "better-auth/node";
import type { NextFunction, Request, Response } from "express";
import { auth } from "@/lib/auth.lib";
import { AppError } from "@/utils/app-error.util";

export const requireAuth = async (
	req: Request,
	_res: Response,
	next: NextFunction,
) => {
	const sessionResponse = await auth.api.getSession({
		headers: fromNodeHeaders(req.headers),
	});

	if (!sessionResponse) {
		throw AppError.unAuthorized("Unauthorized");
	}

	req.auth = sessionResponse;

	next();
};
