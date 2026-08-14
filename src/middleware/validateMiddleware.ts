import type { Request, Response, NextFunction } from "express";
import type { z } from "zod";

export const validate = (
  schema: z.ZodType,
  target: "body" | "query" | "params",
) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      return next(result.error);
    }

    if (target === "query") {
      Object.assign(req.query, result.data);
    } else if (target === "params") {
      Object.assign(req.params, result.data);
    } else {
      req.body = result.data;
    }

    next();
  };
};
