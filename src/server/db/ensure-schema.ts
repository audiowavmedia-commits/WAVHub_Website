/**
 * Creates the site's database tables if they do not exist yet.
 *
 * Mirrors src/server/db/schema.ts. Runs once at server startup so a fresh
 * database (for example a new MySQL service on Railway) is ready without a
 * separate migration step. Existing tables and their data are left untouched.
 */
import mysql from 'mysql2/promise';
import { databaseUsesSsl, getDatabaseCredentials } from './config';

const STATEMENTS: string[] = [
  `CREATE TABLE IF NOT EXISTS \`user\` (
    id VARCHAR(255) NOT NULL PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) NOT NULL UNIQUE,
    email_verified BOOLEAN NOT NULL,
    image TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_admin BOOLEAN NOT NULL DEFAULT FALSE
  )`,
  `CREATE TABLE IF NOT EXISTS \`session\` (
    id VARCHAR(255) NOT NULL PRIMARY KEY,
    expires_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    token VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ip_address TEXT,
    user_agent TEXT,
    user_id VARCHAR(255) NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS \`account\` (
    id VARCHAR(255) NOT NULL PRIMARY KEY,
    account_id VARCHAR(255) NOT NULL,
    provider_id VARCHAR(255) NOT NULL,
    user_id VARCHAR(255) NOT NULL,
    access_token TEXT,
    refresh_token TEXT,
    id_token TEXT,
    access_token_expires_at TIMESTAMP NULL,
    refresh_token_expires_at TIMESTAMP NULL,
    scope TEXT,
    password TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS \`verification\` (
    id VARCHAR(255) NOT NULL PRIMARY KEY,
    identifier VARCHAR(255) NOT NULL,
    value VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
  )`,
  `CREATE TABLE IF NOT EXISTS subscribers (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    subscribed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    source VARCHAR(100) DEFAULT 'website',
    unsubscribe_token VARCHAR(64),
    welcome_sequence_step INT NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS newsletter_log (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    blog_slug VARCHAR(255) NOT NULL,
    blog_title VARCHAR(500) NOT NULL,
    sent_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    recipient_count INT NOT NULL DEFAULT 0,
    sent_by VARCHAR(255),
    status VARCHAR(50) DEFAULT 'sent'
  )`,
  `CREATE TABLE IF NOT EXISTS email_open_log (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    campaign_id INT NOT NULL,
    subscriber_email VARCHAR(255) NOT NULL,
    opened_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_agent TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS social_hooks (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(12) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    target_url TEXT NOT NULL,
    platform VARCHAR(50) NOT NULL,
    headline VARCHAR(280),
    body TEXT,
    image_url TEXT,
    utm_source VARCHAR(100),
    utm_medium VARCHAR(100),
    utm_campaign VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR(255),
    active BOOLEAN NOT NULL DEFAULT TRUE
  )`,
  `CREATE TABLE IF NOT EXISTS hook_click_log (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    hook_id INT NOT NULL,
    clicked_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    referrer TEXT,
    user_agent TEXT,
    country VARCHAR(10),
    ip VARCHAR(64)
  )`,
  `CREATE TABLE IF NOT EXISTS email_click_log (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    campaign_id INT NOT NULL,
    subscriber_email VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    clicked_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
];

export async function ensureDatabaseSchema(): Promise<void> {
  const c = getDatabaseCredentials();
  const connection = await mysql.createConnection({
    host: c.host,
    port: c.port,
    user: c.user,
    password: c.password,
    database: c.database,
    ...(databaseUsesSsl() ? { ssl: { rejectUnauthorized: false } } : {}),
  });
  try {
    for (const sql of STATEMENTS) await connection.query(sql);
    console.log(JSON.stringify({ event: 'db.schema.ready', tables: STATEMENTS.length }));
  } finally {
    await connection.end();
  }
}
