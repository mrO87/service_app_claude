# Bossuyt Technieker — Project Conventions

## Tech Stack
- React + TypeScript, bundled with Vite
- Tailwind CSS v4 (using @tailwindcss/vite plugin)
- Build: `npm run build` (runs tsc + vite build)
- Dev: `npm run dev`

## Project Structure
- `/src` — application source code
- `/src/App.tsx` — root component
- `/src/index.css` — Tailwind CSS entry point (`@import "tailwindcss"`)
- `/public` — static assets

## Language
- UI language: Dutch (Belgium) — nl-BE
- Code, comments, and variable names: English

## Deployment
- Docker build with multi-stage (node build + nginx serve)
- `docker compose up --build` to run locally on port 3080
- Target domain: bossuyt-service.fixassistant.com
