import pool from './db.ts';
import type { User, UserRow } from '../types/index.ts';

const toUser = (row: UserRow): User => ({
  id: row.id,
  email: row.email,
  displayName: row.display_name,
  createdAt: row.created_at.toISOString(),
});

export const findAll = async (): Promise<User[]> => {
  const result = await pool.query<UserRow>(
    'SELECT id, email, display_name, created_at FROM users ORDER BY id ASC',
  );
  return result.rows.map(toUser);
};

export const findById = async (id: number): Promise<User | null> => {
  const result = await pool.query<UserRow>(
    'SELECT id, email, display_name, created_at FROM users WHERE id = $1',
    [id],
  );
  if (result.rows.length === 0) return null;
  return toUser(result.rows[0]);
};

export const findByEmail = async (email: string): Promise<User | null> => {
  const result = await pool.query<UserRow>(
    'SELECT id, email, display_name, created_at FROM users WHERE email = $1',
    [email],
  );
  if (result.rows.length === 0) return null;
  return toUser(result.rows[0]);
};

export const exists = async (id: number): Promise<boolean> => {
  const result = await pool.query('SELECT 1 FROM users WHERE id = $1', [id]);
  return result.rows.length > 0;
};

export const create = async (email: string, displayName: string): Promise<User> => {
  const result = await pool.query<UserRow>(
    'INSERT INTO users (email, display_name) VALUES ($1, $2) RETURNING id, email, display_name, created_at',
    [email, displayName],
  );
  return toUser(result.rows[0]);
};

export const update = async (
  id: number,
  fields: { email?: string; displayName?: string },
): Promise<User | null> => {
  const setClauses: string[] = [];
  const values: (string | number)[] = [];
  let idx = 1;

  if (fields.email !== undefined) {
    setClauses.push(`email = $${idx++}`);
    values.push(fields.email);
  }
  if (fields.displayName !== undefined) {
    setClauses.push(`display_name = $${idx++}`);
    values.push(fields.displayName);
  }

  if (setClauses.length === 0) return findById(id);

  values.push(id);
  const result = await pool.query<UserRow>(
    `UPDATE users SET ${setClauses.join(', ')} WHERE id = $${idx} RETURNING id, email, display_name, created_at`,
    values,
  );
  if (result.rows.length === 0) return null;
  return toUser(result.rows[0]);
};

export const remove = async (id: number): Promise<boolean> => {
  const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
};