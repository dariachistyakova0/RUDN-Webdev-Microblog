import * as usersRepo from '../repositories/users.repository.ts';
import { HttpError } from '../types/index.ts';
import type { User } from '../types/index.ts';

export const listUsers = (): Promise<User[]> => usersRepo.findAll();

export const getUser = async (id: number): Promise<User> => {
  const user = await usersRepo.findById(id);
  if (!user) throw new HttpError(404, 'User not found');
  return user;
};

export const createUser = async (email: string, displayName: string): Promise<User> => {
  const existing = await usersRepo.findByEmail(email);
  if (existing) throw new HttpError(409, 'Email already in use');
  return usersRepo.create(email, displayName);
};

export const updateUser = async (
  id: number,
  fields: { email?: string; displayName?: string },
): Promise<User> => {
  const user = await usersRepo.findById(id);
  if (!user) throw new HttpError(404, 'User not found');

  if (fields.email !== undefined) {
    const existing = await usersRepo.findByEmail(fields.email);
    if (existing && existing.id !== id) throw new HttpError(409, 'Email already in use');
  }

  const updated = await usersRepo.update(id, fields);
  if (!updated) throw new HttpError(404, 'User not found');
  return updated;
};

export const deleteUser = async (id: number): Promise<void> => {
  const removed = await usersRepo.remove(id);
  if (!removed) throw new HttpError(404, 'User not found');
};