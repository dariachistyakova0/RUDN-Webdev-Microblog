import type { Request, Response, NextFunction } from 'express';
import { HttpError } from '../types/index.ts';

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({ error: 'Not found' });
};

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  if (typeof err === 'object' && err !== null && 'status' in err) {
    const status = (err as { status: number }).status;
    if (status >= 400 && status < 500) {
      const message =
        (err as { message?: string }).message ?? 'Bad request';
      res.status(status).json({ error: message });
      return;
    }
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
};