import { z } from "zod";

export const formatError = (issues: z.core.$ZodIssue[]) => {
  return issues.map((issue) => ({
    path: issue.path.join("."),
    code: issue.code,
    message: issue.message,
  }));
};
