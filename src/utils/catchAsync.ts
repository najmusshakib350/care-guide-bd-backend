import type { Request, Response, NextFunction } from "express";

type AsyncController<P = Record<string, string>> = (
  req: Request<P>,
  res: Response,
  next: NextFunction,
) => Promise<void>;

export const catchAsync = <P = Record<string, string>>(
  fn: AsyncController<P>,
) => {
  return (req: Request<P>, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
};
