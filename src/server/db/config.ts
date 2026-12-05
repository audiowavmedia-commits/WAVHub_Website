/**
 * Database configuration loader.
 *
 * Reads MySQL credentials from environment variables (set in Railway):
 *   DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME
 * or a single DATABASE_URL / MYSQL_URL (mysql://user:pass@host:port/name).
 *
 * Falls back to the Airo task config file ($NOMAD_TASK_DIR/config.json) so
 * the project still runs inside Airo.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { env } from 'node:process';

export interface DatabaseCredentials {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

function fromUrl(raw: string): DatabaseCredentials {
  const u = new URL(raw);
  return {
    host: u.hostname,
    port: parseInt(u.port || '3306', 10),
    user: decodeURIComponent(u.username),
    password: decodeURIComponent(u.password),
    database: u.pathname.replace(/^\//, ''),
  };
}

export function getDatabaseCredentials(): DatabaseCredentials {
  if (env.DB_HOST && env.DB_USER && env.DB_NAME) {
    return {
      host: env.DB_HOST,
      port: parseInt(env.DB_PORT || '3306', 10),
      user: env.DB_USER,
      password: env.DB_PASS ?? '',
      database: env.DB_NAME,
    };
  }
  const url = env.DATABASE_URL || env.MYSQL_URL;
  if (url) return fromUrl(url);

  const configPath = join(env.NOMAD_TASK_DIR || '/local', 'config.json');
  if (!existsSync(configPath)) {
    throw new Error(
      'Database not configured: set DB_HOST, DB_PORT, DB_USER, DB_PASS and DB_NAME (or DATABASE_URL).',
    );
  }
  const config = JSON.parse(readFileSync(configPath, 'utf-8'));
  const db = config.DATABASE?.VALUE;
  if (!db?.HOST || !db.PORT || !db.USERNAME || !db.PASSWORD || !db.NAME) {
    throw new Error('Invalid config.json: missing database credentials');
  }
  return {
    host: db.HOST,
    port: parseInt(String(db.PORT), 10),
    user: db.USERNAME,
    password: db.PASSWORD,
    database: db.NAME,
  };
}

/** Use TLS only when asked to (Railway's private network does not need it). */
export function databaseUsesSsl(): boolean {
  return env.DB_SSL === 'true' || (!env.DB_HOST && !env.DATABASE_URL && !env.MYSQL_URL);
}
