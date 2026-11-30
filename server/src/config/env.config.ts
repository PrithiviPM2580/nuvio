import { envSchema } from "@/schema/env.schema";
import { formatError } from "@/utils/index.util";

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
	console.error(formatError(parsedEnv.error.issues));
	process.exit(1);
}

export const ENV = parsedEnv.data;
