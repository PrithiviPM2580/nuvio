import { formatError } from "@/utils/index.util";
import { envSchema } from "@/schema/env.schema";

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(formatError(parsedEnv.error.issues));
  process.exit(1);
}

export const ENV = parsedEnv.data;
