import * as postsRepo from '../repositories/posts.repository.ts';
import * as usersRepo from '../repositories/users.repository.ts';
import { HttpError } from '../types/index.ts';
import type { Post } from '../types/index.ts';
import type { FeedOptions } from '../repositories/posts.repository.ts';

export const listPosts = (opts: FeedOptions): Promise<Post[]> => postsRepo.findFeed(opts);

export const getPost = async (id: number): Promise<Post> => {
  const post = await postsRepo.findById(id);
  if (!post) throw new HttpError(404, 'Post not found');
  return post;
};

export const createPost = async (title: string, body: string, authorId: number): Promise<Post> => {
  const authorExists = await usersRepo.exists(authorId);
  if (!authorExists) throw new HttpError(400, 'Author not found');
  return postsRepo.create(title, body, authorId);
};

export const updatePost = async (
  id: number,
  fields: { title?: string; body?: string },
): Promise<Post> => {
  const updated = await postsRepo.update(id, fields);
  if (!updated) throw new HttpError(404, 'Post not found');
  return updated;
};

export const deletePost = async (id: number): Promise<void> => {
  const removed = await postsRepo.remove(id);
  if (!removed) throw new HttpError(404, 'Post not found');
};