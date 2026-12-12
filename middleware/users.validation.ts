import type { Request, Response, NextFunction } from 'express';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+$/;

const isValidEmail = (value: string): boolean => EMAIL_REGEX.test(value);

export const validateCreateUser = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { email, displayName } = req.body ?? {};

  if (typeof email !== 'string') {
    res.status(400).json({ error: 'email is required and must be a string' });
    return;
  }
  const trimmedEmail = email.trim();
  if (!isValidEmail(trimmedEmail)) {
    res.status(400).json({ error: 'email is invalid' });
    return;
  }

  if (typeof displayName !== 'string') {
    res.status(400).json({ error: 'displayName is required and must be a string' });
    return;
  }
  const trimmedName = displayName.trim();
  if (trimmedName.length < 1 || trimmedName.length > 50) {
    res.status(400).json({ error: 'displayName must be 1-50 characters' });
    return;
  }

  req.body = { email: trimmedEmail, displayName: trimmedName };
  next();
};

export const validatePatchUser = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const body = req.body ?? {};
  const hasEmail = body.email !== undefined;
  const hasName = body.displayName !== undefined;

  if (!hasEmail && !hasName) {
    res.status(400).json({ error: 'At least one of email or displayName is required' });
    return;
  }

  const result: { email?: string; displayName?: string } = {};

  if (hasEmail) {
    if (typeof body.email !== 'string') {
      res.status(400).json({ error: 'email must be a string' });
      return;
    }
    const trimmed = body.email.trim();
    if (!isValidEmail(trimmed)) {
      res.status(400).json({ error: 'email is invalid' });
      return;
    }
    result.email = trimmed;
  }

  if (hasName) {
    if (typeof body.displayName !== 'string') {
      res.status(400).json({ error: 'displayName must be a string' });
      return;
    }
    const trimmed = body.displayName.trim();
    if (trimmed.length < 1 || trimmed.length > 50) {
      res.status(400).json({ error: 'displayName must be 1-50 characters' });
      return;
    }
    result.displayName = trimmed;
  }

  req.body = result;
  next();
};