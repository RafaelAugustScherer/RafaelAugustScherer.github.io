# RAS/OS storage worker

A tiny Cloudflare Worker backing the desktop's public filesystem. Each username maps
to one Durable Object (SQLite-backed) holding a single JSON blob of that user's files.

- `GET  /fs/:user` → `{ version, nodes }`
- `PUT  /fs/:user` → body `{ nodes: [...] }`, max 256 KB
- `GET  /lobby?name=<visitor name>` → WebSocket. One shared lobby (a second Durable Object)
  that tells every visitor who else is online and what other visitors did, and keeps the
  last 20 of those actions. Names must come from the word lists in
  `src/os/presence/names.ts`; the messages are typed in `src/os/presence/protocol.ts`.

No secrets live in this repo. The browser only ever calls these two public endpoints;
everything stored here is public by design.

## Deploy

```bash
cd worker
npm install
npx wrangler login        # opens the browser; authorizes your Cloudflare account
npx wrangler deploy
```

`wrangler deploy` prints the live URL, e.g. `https://ras-os.<subdomain>.workers.dev`.

## Run it locally

```bash
npm --prefix worker run dev -- --port 8787
VITE_STORAGE_URL=http://localhost:8787 npx vite --port 5174 --strictPort
```

Open `http://localhost:5174` and `http://[::1]:5174` to be two different visitors.

## Point the site at it

Set the build-time env var so the app uses the worker as its source of truth
(it falls back to localStorage when unset):

```bash
# .env at the repo root
VITE_STORAGE_URL=https://ras-os.<subdomain>.workers.dev
```

Rebuild and redeploy the site. Without this variable the desktop still works fully,
storing each user's files in that browser's localStorage only.
