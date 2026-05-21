# C N Mythri - Portfolio

Modern animated portfolio with React, Tailwind CSS, Three.js, Node.js, and PostgreSQL (Neon).

## Local Setup

### 1. Database (Neon - free)
1. Go to [neon.tech](https://neon.tech) → create account → new project
2. Copy the connection string

### 2. Backend
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your Neon DATABASE_URL
npm run setup-db
npm run seed
npm run dev
```

### 3. Frontend
```bash
cd client
npm install
npm run dev
```
Visit `http://localhost:5173`

## Deployment

| Service | Platform | Root Dir |
|---------|----------|----------|
| Frontend | Vercel | `client` |
| Backend | Render | `server` |
| Database | Neon | — |

Add `VITE_API_URL=https://your-render-url.onrender.com` as env var on Vercel.
