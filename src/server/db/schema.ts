/**
 * Drizzle ORM schema entrypoint.
 *
 * Define your database tables here by exporting mysqlTable instances.
 *
 * Example:
 * export const users = mysqlTable('users', {
 *   id: int('id').primaryKey().autoincrement(),
 *   name: varchar('name', { length: 255 }).notNull(),
 *   email: varchar('email', { length: 255 }).notNull().unique(),
 *   createdAt: timestamp('created_at').defaultNow(),
 * });
 *
 * After modifying this file:
 * 1. Run: npx drizzle-kit generate
 * 2. Run: npx drizzle-kit migrate
 */

import { mysqlTable, varchar, text, timestamp, boolean, int } from 'drizzle-orm/mysql-core';

// BetterAuth required tables
export const user = mysqlTable('user', {
  id: varchar('id', { length: 255 }).primaryKey(),
  name: varchar('name', { length: 255 }),
  email: varchar('email', { length: 255 }).notNull().unique(),
  emailVerified: boolean('email_verified').notNull(),
  image: text('image'),
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
  isAdmin: boolean('is_admin').notNull().default(false),
});

export const session = mysqlTable('session', {
  id: varchar('id', { length: 255 }).primaryKey(),
  expiresAt: timestamp('expires_at').notNull(),
  token: varchar('token', { length: 255 }).notNull().unique(),
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  userId: varchar('user_id', { length: 255 }).notNull(),
});

export const account = mysqlTable('account', {
  id: varchar('id', { length: 255 }).primaryKey(),
  accountId: varchar('account_id', { length: 255 }).notNull(),
  providerId: varchar('provider_id', { length: 255 }).notNull(),
  userId: varchar('user_id', { length: 255 }).notNull(),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  idToken: text('id_token'),
  accessTokenExpiresAt: timestamp('access_token_expires_at'),
  refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
});

export const verification = mysqlTable('verification', {
  id: varchar('id', { length: 255 }).primaryKey(),
  identifier: varchar('identifier', { length: 255 }).notNull(),
  value: varchar('value', { length: 255 }).notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at'),
  updatedAt: timestamp('updated_at'),
});

// WAVHub subscribers — people who sign up to receive newsletters/blog updates
export const subscribers = mysqlTable('subscribers', {
  id: int('id').primaryKey().autoincrement(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  subscribedAt: timestamp('subscribed_at').defaultNow().notNull(),
  active: boolean('active').notNull().default(true),
  source: varchar('source', { length: 100 }).default('website'),
  unsubscribeToken: varchar('unsubscribe_token', { length: 64 }),
  /**
   * Welcome sequence progress:
   *   0 = only the instant welcome email has been sent
   *   1 = Day-3 follow-up sent
   *   2 = Day-7 follow-up sent (sequence complete)
   */
  welcomeSequenceStep: int('welcome_sequence_step').notNull().default(0),
});

// Newsletter send log — tracks which posts were sent and to how many subscribers
export const newsletterLog = mysqlTable('newsletter_log', {
  id: int('id').primaryKey().autoincrement(),
  blogSlug: varchar('blog_slug', { length: 255 }).notNull(),
  blogTitle: varchar('blog_title', { length: 500 }).notNull(),
  sentAt: timestamp('sent_at').defaultNow().notNull(),
  recipientCount: int('recipient_count').notNull().default(0),
  sentBy: varchar('sent_by', { length: 255 }),
  status: varchar('status', { length: 50 }).default('sent'),
});

// Email open tracking — one row per unique open event
export const emailOpenLog = mysqlTable('email_open_log', {
  id: int('id').primaryKey().autoincrement(),
  campaignId: int('campaign_id').notNull(),          // FK → newsletter_log.id
  subscriberEmail: varchar('subscriber_email', { length: 255 }).notNull(),
  openedAt: timestamp('opened_at').defaultNow().notNull(),
  userAgent: text('user_agent'),
});

// Social hooks — short trackable links that point to blog posts or pages
export const socialHooks = mysqlTable('social_hooks', {
  id: int('id').primaryKey().autoincrement(),
  code: varchar('code', { length: 12 }).notNull().unique(),   // short code e.g. "wv_abc123"
  title: varchar('title', { length: 255 }).notNull(),          // internal label
  targetUrl: text('target_url').notNull(),                     // destination (blog post, page, external)
  platform: varchar('platform', { length: 50 }).notNull(),     // 'x' | 'facebook' | 'linkedin' | 'html' | 'image' | 'general'
  headline: varchar('headline', { length: 280 }),              // social copy headline
  body: text('body'),                                          // social copy body / caption
  imageUrl: text('image_url'),                                 // OG/preview image URL
  utmSource: varchar('utm_source', { length: 100 }),
  utmMedium: varchar('utm_medium', { length: 100 }),
  utmCampaign: varchar('utm_campaign', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  createdBy: varchar('created_by', { length: 255 }),
  active: boolean('active').notNull().default(true),
});

// Hook click log — one row per click on a social hook short link
export const hookClickLog = mysqlTable('hook_click_log', {
  id: int('id').primaryKey().autoincrement(),
  hookId: int('hook_id').notNull(),                            // FK → social_hooks.id
  clickedAt: timestamp('clicked_at').defaultNow().notNull(),
  referrer: text('referrer'),
  userAgent: text('user_agent'),
  country: varchar('country', { length: 10 }),
  ip: varchar('ip', { length: 64 }),
});

// Email click tracking — one row per unique link-click event
export const emailClickLog = mysqlTable('email_click_log', {
  id: int('id').primaryKey().autoincrement(),
  campaignId: int('campaign_id').notNull(),          // FK → newsletter_log.id
  subscriberEmail: varchar('subscriber_email', { length: 255 }).notNull(),
  url: text('url').notNull(),
  clickedAt: timestamp('clicked_at').defaultNow().notNull(),
});
