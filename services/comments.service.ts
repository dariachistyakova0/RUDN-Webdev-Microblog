import * as commentsRepo from '../repositories/comments.repository.ts';
import * as postsRepo from '../repositories/posts.repository.ts';
import * as usersRepo from '../repositories/users.repository.ts';
import { HttpError } from '../types/index.ts';
import type { Comment } from '../types/index.ts';

export const listComments = async (postId: number): Promise<Comment[]> => {
  const postExists = await postsRepo.exists(postId);
  if (!postExists) throw new HttpError(404, 'Post not found');
  return commentsRepo.findByPostId(postId);
};

export const createComment = async (
  postId: number,
  body: string,
  authorId: number,
): Promise<Comment> => {
  const postExists = await postsRepo.exists(postId);
  if (!postExists) throw new HttpError(404, 'Post not found');
  const authorExists = await usersRepo.exists(authorId);
  if (!authorExists) throw new HttpError(400, 'Author not found');
  return commentsRepo.create(postId, body, authorId);
};

export const updateComment = async (id: number, body: string): Promise<Comment> => {
  const updated = await commentsRepo.update(id, body);
  if (!updated) throw new HttpError(404, 'Comment not found');
  return updated;
};

export const deleteComment = async (id: number): Promise<void> => {
  const removed = await commentsRepo.remove(id);
  if (!removed) throw new HttpError(404, 'Comment not found');
};