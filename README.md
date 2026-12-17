# Puzzles

A collection of cognitive tests measuring different mental skills — built in 7 days for a job application's take-home project. The tight deadline forced modular, fast-to-write code, which turned out to be a more valuable exercise than the puzzles themselves.

## Puzzles

- **Word Search** (`/analytical`) — find hidden words in a letter grid
- **Memory** (`/memory`) — match pairs of cards
- **Tower of Hanoi** (`/logical`) — classic disk-stacking logic puzzle
- **Whack-a-Mole** (`/speed`) — reaction speed test
- **Ping Pong** (`/pingpong`) — hand-eye coordination test
- **Mystery Mansion** (`/story`) — narrative-driven puzzle

Login and a dashboard track results across sessions, backed by Firebase.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

## Deploy

`pnpm build` builds the static SPA, and `pnpm deploy` deploys Worker `puzzle` to Cloudflare Workers at [puzzle.nandanvarma.com](https://puzzle.nandanvarma.com).

Firebase client config is read at build time from `VITE_FIREBASE_*` (see `.env.example`).

## Built with

- [Vite](https://vite.dev) + [React Router](https://reactrouter.com)
- [Firebase](https://firebase.google.com) — auth and stored results
- [Tailwind CSS](https://tailwindcss.com)
- [Cloudflare Workers](https://workers.cloudflare.com) (static assets)
