# Moments with Samashi

A premium wedding website for Sameera (Sam) and Ashani (Ashi), built with Angular standalone components, Tailwind CSS, and a NestJS + MongoDB backend.

## Features
- Landing hero with countdown timer and smooth scroll CTA
- Wedding details with ceremony timeline and maps button
- Pre-shoot gallery with lightbox modal
- Guestbook wishes and guest photo uploads
- Reporting and admin moderation tools

## Frontend (Angular)
- Install dependencies: `npm install`
- Start the dev server: `npm run start`
- Build for production: `npm run build`

## Backend (NestJS)
- Go to the server folder: `cd server`
- Install dependencies: `npm install`
- Configure environment: copy `.env.example` to `.env` and fill values
- Start the API server: `npm run start:dev`

## Admin Access
- Default password is `samashi-admin` (see `src/environments/environment.ts`).
- This is client-side only and should be replaced with a secure auth flow before production.
- Admin API requests require `ADMIN_API_TOKEN` in the backend `.env`.

## Slideshow + Upload
- `/slideshow` for live display mode.
- `/upload` for direct guest uploads.

## Background Music
- Add a romantic track at `public/romantic.mp3` (the toggle is muted by default).

## Notes
- Gallery and hero images use external placeholder sources. Replace them with final photography assets before launch.
