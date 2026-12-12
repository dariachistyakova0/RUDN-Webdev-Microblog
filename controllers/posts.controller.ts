import type { Request, Response, NextFunction } from 'express';
import * as postsService from '../services/posts.service.ts';

const parseId = (raw: string): number | null => {
  if (!/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
};

export const listPosts = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { authorId, q, sort, limit, page } = req.query;

    let authorIdNum: number | undefined;
    if (authorId !== undefined) {
      if (typeof authorId !== 'string' || !/^\d+$/.test(authorId)) {
        res.status(400).json({ error: 'authorId must be a positive integer' });
        return;
      }
      const n = Number(authorId);
      if (!Number.isInteger(n) || n <= 0) {
        res.status(400).json({ error: 'authorId must be a positive integer' });
        return;
      }
      authorIdNum = n;
    }

    let qStr: string | undefined;
    if (q !== undefined) {
      if (typeof q !== 'string') {
        res.status(400).json({ error: 'q must be a string' });
        return;
      }
      const trimmed = q.trim();
      if (trimmed.length > 0) qStr = trimmed;
    }

    let sortStr: 'new' | 'old' | 'title' = 'new';
    if (sort !== undefined) {
      if (typeof sort !== 'string' || !['new', 'old', 'title'].includes(sort)) {
        res.status(400).json({ error: 'sort must be new, old or title' });
        return;
      }
      sortStr = sort as 'new' | 'old' | 'title';
    }

    let limitNum = 10;
    if (limit !== undefined) {
      if (typeof limit !== 'string' || !/^\d+$/.test(limit)) {
        res.status(400).json({ error: 'limit must be an integer' });
        return;
      }
      const n = Number(limit);
      if (!Number.isInteger(n) || n < 1 || n > 50) {
        res.status(400).json({ error: 'limit must be 1-50' });
        return;
      }
      limitNum = n;
    }

    let pageNum = 1;
    if (page !== undefined) {
      if (typeof page !== 'string' || !/^\d+$/.test(page)) {
        res.status(400).json({ error: 'page must be a positive integer' });
        return;
      }
      const n = Number(page);
      if (!Number.isInteger(n) || n < 1) {
        res.status(400).json({ error: 'page must be a positive integer' });
        return;
      }
      pageNum = n;
    }

    const posts = await postsService.listPosts({
      authorId: authorIdNum,
      q: qStr,
      sort: sortStr,
      limit: limitNum,
      page: pageNum,
    });
    res.status(200).json(posts);
  } catch (err) {
    next(err);
  }
};

export const getPost = async (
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
    const post = await postsService.getPost(id);
    res.status(200).json(post);
  } catch (err) {
    next(err);
  }
};

export const createPost = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { title, body, authorId } = req.body as {
      title: string;
      body: string;
      authorId: number;
    };
    const post = await postsService.createPost(title, body, authorId);
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
};

export const updatePost = async (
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
    const fields = req.body as { title?: string; body?: string };
    const post = await postsService.updatePost(id, fields);
    res.status(200).json(post);
  } catch (err) {
    next(err);
  }
};

export const deletePost = async (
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
    await postsService.deletePost(id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};