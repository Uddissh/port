# Uddissh Verma — Portfolio

This repo provides a self-hosted, full-stack portfolio site with a React frontend and a Node.js backend (Express-like) for contact, projects, and uptime endpoints.

What’s included
- Frontend: React (Vite) SPA with sections for Hero, About, Projects, Skills, Timeline, and Contact
- Backend: Node.js Express-like API with endpoints /api/health, /api/uptime, /api/projects, /api/contact
- Docker setup: Dockerfile + docker-compose for backend; optional MongoDB
- Nginx snippet for reverse proxy
- Environment example (.env.example) and sensitive info guidance

How to run locally
- Prereqs: Node.js, Docker, Docker Compose, a Linux-ready host (Ubuntu recommended)
- Start backend (optional: via Docker Compose):
  1) docker compose up -d
- Start frontend (in a separate shell):
  1) cd portfolio/frontend
  2) npm install
  3) npm run start
- Visit http://your.server or http://localhost:5173 (frontend)
- API is available at http://localhost:3001/api/

Notes
- The frontend uses a compact, terminal-inspired aesthetic per the design brief.
- The backend stores contact form submissions in SQLite and can notify via SMTP if configured.
- The project list is seeded from the embedded data in the backend and the frontend data file.
