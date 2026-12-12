import pool from './db.ts';
import type { Comment, CommentRow } from '../types/index.ts';

const toComment = (row: CommentRow): Comment => ({
  id: row.id,
  postId: row.post_id,
  body: row.body,
  author: { id: row.author_id, displayName: row.author_display_name },
  createdAt: row.created_at.toISOString(),
});

export const findByPostId = async (postId: number): Promise<Comment[]> => {
  const result = await pool.query<CommentRow>(
    `SELECT c.id, c.post_id, c.body, c.author_id, c.created_at,
            u.display_name AS author_display_name
     FROM comments c
     JOIN users u ON u.id = c.author_id
     WHERE c.post_id = $1
     ORDER BY c.created_at ASC, c.id ASC`,
    [postId],
  );
  return result.rows.map(toComment);
};

export const findById = async (id: number): Promise<Comment | null> => {
  const result = await pool.query<CommentRow>(
    `SELECT c.id, c.post_id, c.body, c.author_id, c.created_at,
            u.display_name AS author_display_name
     FROM comments c
     JOIN users u ON u.id = c.author_id
     WHERE c.id = $1`,
    [id],
  );
  if (result.rows.length === 0) return null;
  return toComment(result.rows[0]);
};

export const create = async (postId: number, body: string, authorId: number): Promise<Comment> => {
  const insertResult = await pool.query<{ id: number }>(
    'INSERT INTO comments (post_id, body, author_id) VALUES ($1, $2, $3) RETURNING id',
    [postId, body, authorId],
  );
  const created = await findById(insertResult.rows[0].id);
  return created!;
};

export const update = async (id: number, body: string): Promise<Comment | null> => {
  const result = await pool.query(
    'UPDATE comments SET body = $1 WHERE id = $2 RETURNING id',
    [body, id],
  );
  if (result.rows.length === 0) return null;
  return findById(id);
};

export const remove = async (id: number): Promise<boolean> => {
  const result = await pool.query('DELETE FROM comments WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
};