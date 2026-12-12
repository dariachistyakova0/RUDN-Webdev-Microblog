import type { Request, Response, NextFunction } from 'express';

export const validateCreatePost = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { title, body, authorId } = req.body ?? {};

  if (typeof title !== 'string') {
    res.status(400).json({ error: 'title is required and must be a string' });
    return;
  }
  const trimmedTitle = title.trim();
  if (trimmedTitle.length < 1 || trimmedTitle.length > 100) {
    res.status(400).json({ error: 'title must be 1-100 characters' });
    return;
  }

  if (typeof body !== 'string') {
    res.status(400).json({ error: 'body is required and must be a string' });
    return;
  }
  const trimmedBody = body.trim();
  if (trimmedBody.length < 1 || trimmedBody.length > 5000) {
    res.status(400).json({ error: 'body must be 1-5000 characters' });
    return;
  }

  if (typeof authorId !== 'number' || !Number.isInteger(authorId) || authorId <= 0) {
    res.status(400).json({ error: 'authorId must be a positive integer' });
    return;
  }

  req.body = { title: trimmedTitle, body: trimmedBody, authorId };
  next();
};

export const validatePatchPost = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const body = req.body ?? {};
  const hasTitle = body.title !== undefined;
  const hasBody = body.body !== undefined;

  if (!hasTitle && !hasBody) {
    res.status(400).json({ error: 'At least one of title or body is required' });
    return;
  }

  const result: { title?: string; body?: string } = {};

  if (hasTitle) {
    if (typeof body.title !== 'string') {
      res.status(400).json({ error: 'title must be a string' });
      return;
    }
    const trimmed = body.title.trim();
    if (trimmed.length < 1 || trimmed.length > 100) {
      res.status(400).json({ error: 'title must be 1-100 characters' });
      return;
    }
    result.title = trimmed;
  }

  if (hasBody) {
    if (typeof body.body !== 'string') {
      res.status(400).json({ error: 'body must be a string' });
      return;
    }
    const trimmed = body.body.trim();
    if (trimmed.length < 1 || trimmed.length > 5000) {
      res.status(400).json({ error: 'body must be 1-5000 characters' });
      return;
    }
    result.body = trimmed;
  }

  req.body = result;
  next();
};