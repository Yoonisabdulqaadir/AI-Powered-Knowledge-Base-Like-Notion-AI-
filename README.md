# AI Knowledge Hub

Monorepo layout:

- `frontend/`: Next.js (App Router) + Tailwind UI (runs on `http://localhost:3000`)
- `backend/`: Express API (runs on `http://localhost:4000`, health: `GET /health`)

## Run

```powershell
npm install
npm run dev
```

Open `http://localhost:3000` (frontend). Backend is `http://localhost:4000/health`.

## MongoDB

1. Copy `backend/.env.example` to `backend/.env`
2. Set `MONGODB_URI` (local MongoDB or Atlas)

Useful test URLs (after `npm run dev`):

- `http://localhost:4000/db/status` (connects + lists collections)
- `http://localhost:4000/db/collections`
- `http://localhost:4000/db/collections/<COLLECTION>/sample?limit=5`

## No Localhost URLs (Deployed)

If you don’t want `localhost` URLs:

- Deploy the backend somewhere (Render/Railway/Fly/etc) and set:
  - `backend/.env` (or provider env vars): `MONGODB_URI=...` and `CORS_ORIGIN=https://your-frontend-domain`
- Point the frontend at that backend by setting:
  - `frontend/.env` (copy from `frontend/.env.example`): `NEXT_PUBLIC_API_BASE_URL=https://your-backend-domain`

## Notes

Don’t `cd .next` to run commands. `.next/` is generated build output; always run `npm ...` from the repo root (workspaces) or from `frontend/`.
