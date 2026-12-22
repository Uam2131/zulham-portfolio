# Zulham Amin Ristianto — Automation Engineering Portfolio

Polished portfolio website separating **frontend** (static HTML/CSS/JS) and **backend** (Node.js/Express).

## Structure

```
zulham-portfolio-main/
├── frontend/          # Static frontend (served by backend)
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── *.jpg, *.png, *.pdf  # assets
├── backend/           # Node.js + Express API
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── .gitignore
├── push.bat
└── README.md
```

## Frontend

Open `frontend/index.html` directly in a browser, or serve it through the backend.

## Backend

```bash
cd backend
npm install
cp .env.example .env   # optional
npm start
```

Endpoints:
- `GET /api/health` — health check
- `POST /api/contact` — contact form submission (JSON body: name, email, message)
- `GET /api/messages` — list received messages (dev)

The backend serves the `frontend/` folder as static files and falls back to `index.html`.

## Deploy

- Frontend: static hosting (Vercel, Netlify, GitHub Pages)
- Backend: Render, Railway, Fly.io, or any Node host

Set `PORT` env var for the backend.
