import type { Request, Response, NextFunction } from 'express';
import * as usersService from '../services/users.service.ts';

const parseId = (raw: string): number | null => {
  if (!/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
};

export const listUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const users = await usersService.listUsers();
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
};

export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: 'Invalid id' });
      return;
    }
    const user = await usersService.getUser(id);
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { email, displayName } = req.body as { email: string; displayName: string };
    const user = await usersService.createUser(email, displayName);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: 'Invalid id' });
      return;
    }
    const fields = req.body as { email?: string; displayName?: string };
    const user = await usersService.updateUser(id, fields);
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: 'Invalid id' });
      return;
    }
    await usersService.deleteUser(id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};