import type { Request, Response, NextFunction } from 'express';

export const validateCreateComment = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { body, authorId } = req.body ?? {};

  if (typeof body !== 'string') {
    res.status(400).json({ error: 'body is required and must be a string' });
    return;
  }
  const trimmed = body.trim();
  if (trimmed.length < 1 || trimmed.length > 1000) {
    res.status(400).json({ error: 'body must be 1-1000 characters' });
    return;
  }

  if (typeof authorId !== 'number' || !Number.isInteger(authorId) || authorId <= 0) {
    res.status(400).json({ error: 'authorId must be a positive integer' });
    return;
  }

  req.body = { body: trimmed, authorId };
  next();
};

export const validatePatchComment = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const body = req.body ?? {};

  if (body.body === undefined) {
    res.status(400).json({ error: 'body is required' });
    return;
  }
  if (typeof body.body !== 'string') {
    res.status(400).json({ error: 'body must be a string' });
    return;
  }
  const trimmed = body.body.trim();
  if (trimmed.length < 1 || trimmed.length > 1000) {
    res.status(400).json({ error: 'body must be 1-1000 characters' });
    return;
  }

  req.body = { body: trimmed };
  next();
};