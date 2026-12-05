# WAVHub website

Source for https://wavhub.global (Vite + React, server-rendered by Express, MySQL via Drizzle).

- Hosting: Railway project "Websites", service `wavhub`. Pushes to `main` deploy automatically.
- Build: `npm install && npm run build`. Start: `npm start`. Health check: `/api/health`.
- Database: MySQL. Credentials from `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`. Tables are created at startup if missing (`src/server/db/ensure-schema.ts`).
- Persistent files: set `DATA_DIR` to a mounted volume. Blog posts written in the admin go to `DATA_DIR/blog-posts`, uploaded images to `DATA_DIR/blog-images` (served at `/airo-assets/uploads/blog-images`).
- Admin (`/admin`): better-auth. Needs `BETTER_AUTH_SECRET`; the admin account is created from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
- Email (contact forms, welcome sequence, newsletters, password resets): SMTP via `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`. Nothing is sent until these are set.
- Analytics: self-hosted Umami (cookie-free).

See `env.example` for the full list of settings.
