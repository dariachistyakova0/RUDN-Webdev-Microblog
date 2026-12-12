import type { Request, Response, NextFunction } from 'express';
import * as commentsService from '../services/comments.service.ts';

const parseId = (raw: string): number | null => {
  if (!/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
};

export const listComments = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const postId = parseId(req.params.postId);
    if (postId === null) {
      res.status(400).json({ error: 'Invalid postId' });
      return;
    }
    const comments = await commentsService.listComments(postId);
    res.status(200).json(comments);
  } catch (err) {
    next(err);
  }
};

export const createComment = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const postId = parseId(req.params.postId);
    if (postId === null) {
      res.status(400).json({ error: 'Invalid postId' });
      return;
    }
    const { body, authorId } = req.body as { body: string; authorId: number };
    const comment = await commentsService.createComment(postId, body, authorId);
    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

export const updateComment = async (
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
    const { body } = req.body as { body: string };
    const comment = await commentsService.updateComment(id, body);
    res.status(200).json(comment);
  } catch (err) {
    next(err);
  }
};

export const deleteComment = async (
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
    await commentsService.deleteComment(id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};