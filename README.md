# MusicLink — Smart-link platform for music releases

Full-stack MVP similar to Bandlink:

- **Frontend:** Next.js + React + TailwindCSS
- **Backend:** Node.js + Express API
- **Database:** PostgreSQL
- **Auth:** Email/password + OAuth (Google, Apple via NextAuth)
- **Storage:** Cover uploads and platform logos

## Included user roles

1. Visitor
2. Registered user
3. Artist
4. Admin

## Features implemented

- Public smart-link page (`/[slug]`) with:
  - Cover, artist, verification badge, release title
  - Like / comment / repost counters
  - Platform buttons with logo and action text
- Artist dashboard (`/artist`) with release form + analytics cards
- User dashboard (`/user`) with saved releases and comments
- Admin panel (`/admin`) for moderation and platform manager
- Express API with release/auth/admin endpoints
- SQL schema for users, artists, releases, links, likes, comments, clicks
- OpenGraph metadata and mobile-first UI design

## Quick start

```bash
npm install
cp .env.example .env
npm run dev
```

- Frontend: `http://localhost:3000`
- API: `http://localhost:4000`

## Database setup

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

## API examples

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/releases/:slug`
- `POST /api/releases` (multipart for `cover_image`)
- `GET /api/admin/overview`
