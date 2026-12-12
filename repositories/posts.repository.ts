import pool from './db.ts';
import type { Post, PostRow } from '../types/index.ts';

const toPost = (row: PostRow): Post => ({
  id: row.id,
  title: row.title,
  body: row.body,
  author: { id: row.author_id, displayName: row.author_display_name },
  commentsCount: Number(row.comments_count),
  createdAt: row.created_at.toISOString(),
});

export interface FeedOptions {
  authorId?: number;
  q?: string;
  sort: 'new' | 'old' | 'title';
  limit: number;
  page: number;
}

const SORT_MAP: Record<FeedOptions['sort'], string> = {
  new: 'p.created_at DESC, p.id DESC',
  old: 'p.created_at ASC, p.id ASC',
  title: 'p.title ASC, p.id ASC',
};

export const findFeed = async (opts: FeedOptions): Promise<Post[]> => {
  const conditions: string[] = [];
  const values: (string | number)[] = [];
  let idx = 1;

  if (opts.authorId !== undefined) {
    conditions.push(`p.author_id = $${idx++}`);
    values.push(opts.authorId);
  }
  if (opts.q !== undefined && opts.q.length > 0) {
    conditions.push(`p.title ILIKE $${idx++}`);
    values.push(`%${opts.q}%`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderBy = SORT_MAP[opts.sort];
  const offset = (opts.page - 1) * opts.limit;

  const limitIdx = idx++;
  values.push(opts.limit);
  const offsetIdx = idx++;
  values.push(offset);

  const sql = `
    SELECT p.id, p.title, p.body, p.author_id, p.created_at,
           u.display_name AS author_display_name,
           COUNT(c.id)::int AS comments_count
    FROM posts p
    JOIN users u ON u.id = p.author_id
    LEFT JOIN comments c ON c.post_id = p.id
    ${where}
    GROUP BY p.id, u.display_name
    ORDER BY ${orderBy}
    LIMIT $${limitIdx} OFFSET $${offsetIdx}
  `;

  const result = await pool.query<PostRow>(sql, values);
  return result.rows.map(toPost);
};

export const findById = async (id: number): Promise<Post | null> => {
  const result = await pool.query<PostRow>(
    `SELECT p.id, p.title, p.body, p.author_id, p.created_at,
            u.display_name AS author_display_name,
            COUNT(c.id)::int AS comments_count
     FROM posts p
     JOIN users u ON u.id = p.author_id
     LEFT JOIN comments c ON c.post_id = p.id
     WHERE p.id = $1
     GROUP BY p.id, u.display_name`,
    [id],
  );
  if (result.rows.length === 0) return null;
  return toPost(result.rows[0]);
};

export const exists = async (id: number): Promise<boolean> => {
  const result = await pool.query('SELECT 1 FROM posts WHERE id = $1', [id]);
  return result.rows.length > 0;
};

export const create = async (title: string, body: string, authorId: number): Promise<Post> => {
  const insertResult = await pool.query<{ id: number }>(
    'INSERT INTO posts (title, body, author_id) VALUES ($1, $2, $3) RETURNING id',
    [title, body, authorId],
  );
  const created = await findById(insertResult.rows[0].id);
  return created!;
};

export const update = async (
  id: number,
  fields: { title?: string; body?: string },
): Promise<Post | null> => {
  const setClauses: string[] = [];
  const values: (string | number)[] = [];
  let idx = 1;

  if (fields.title !== undefined) {
    setClauses.push(`title = $${idx++}`);
    values.push(fields.title);
  }
  if (fields.body !== undefined) {
    setClauses.push(`body = $${idx++}`);
    values.push(fields.body);
  }

  if (setClauses.length === 0) return findById(id);

  values.push(id);
  const result = await pool.query(
    `UPDATE posts SET ${setClauses.join(', ')} WHERE id = $${idx} RETURNING id`,
    values,
  );
  if (result.rows.length === 0) return null;
  return findById(id);
};

export const remove = async (id: number): Promise<boolean> => {
  const result = await pool.query('DELETE FROM posts WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
};