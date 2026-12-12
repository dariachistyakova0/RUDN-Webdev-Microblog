import fs from 'node:fs';
import pg from 'pg';

const { Client } = pg;

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL is not set');
  process.exit(1);
}

const client = new Client({ connectionString: url });
await client.connect();

const schemaSql = fs.readFileSync('db/schema.sql', 'utf8');
const seedSql = fs.readFileSync('db/seed.sql', 'utf8');

await client.query(schemaSql);
await client.query(seedSql);

await client.end();
console.log('Database reset complete');