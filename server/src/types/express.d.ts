import { Session, User } from "better-auth";

declare global {
	namespace Express {
		interface Request {
			auth?: {
				user: User;
				session: Session;
			};
		}
	}
}
