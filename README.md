# Happy Packers & Movers — React + Express + MongoDB

## Setup
1. `npm install` at project root, `npm install` in `client/` and `server/`.
2. Copy `server/.env.example` to `server/.env`, configure MongoDB and SMTP credentials. Never commit `.env`.
3. `npm run dev` starts the Vite frontend on port 3000 and Express API on port 5000.
4. Open http://localhost:3000. Vite proxies `/api` to the backend.

## Pages
`/`, `/services`, `/about`, `/contact` are React Router routes. Existing HTML body content was migrated into React-rendered components and existing CSS/assets retained.

## API
`GET /api/health`; `POST /api/enquiries` stores and emails an enquiry; `POST /api/contact` stores contact messages.

## Security and deployment notes
Do not expose enquiry GET/PUT/DELETE without authentication and authorization. Configure `CLIENT_URL` and credentials for production. For search SEO, prerender the public routes and provide a real domain-based sitemap and canonical URLs after deployment. Verify MongoDB, SMTP, and responsive UI in your own environment.
