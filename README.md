# MERN Hiring Funnel

Full-stack MERN sample that demonstrates JWT authentication, a Mongo-backed applications collection, funnel analytics via aggregation pipelines, a React dashboard, and Docker Compose orchestration. It is designed to be a proof-of-knowledge starter for showcasing end-to-end hiring analytics workflows.

## Features
- Secure auth: bcrypt password hashing, JWT sessions, protected Express routes, client session storage.
- Applications CRUD: create/read/update/delete candidates with stage history tracking and notes.
- Analytics endpoints: Mongo aggregation pipelines for stage counts, conversion rates, and source mix.
- React dashboard: login screen plus a minimal analytics + CRUD interface powered by Vite + Axios.
- Seed script: preloads an admin account and realistic candidate funnel data.
- Docker Compose: spins up MongoDB, the API, and the React dev server in one command.

## Project layout
```
client/   # Vite + React dashboard (login, analytics, CRUD views)
server/   # Express API, Mongo models, JWT auth, aggregation controllers
.env.example  # Shared environment template for the API
client/.env.example # Vite env template for the dashboard
```

## Local development
1. **Environment setup**
   ```bash
   cp .env.example .env
   cp client/.env.example client/.env
   ```
   Update `MONGO_URI`, `JWT_SECRET`, and `VITE_API_URL` if needed.

2. **Install dependencies**
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. **Seed the database** (requires Mongo running per your `.env`):
   ```bash
   cd server
   npm run seed
   ```
   Use the printed admin credentials (default `admin@example.com` / `Admin123!`).

4. **Run the API**
   ```bash
   cd server
   npm run dev
   ```

5. **Run the React dashboard**
   ```bash
   cd client
   npm run dev -- --host
   ```
   Visit `http://localhost:5173` and log in with the seeded admin.

## Docker Compose workflow
```bash
docker compose up --build
```
Services:
- `mongo`: MongoDB 7 with a persistent volume.
- `server`: Express API with hot reload (`npm run dev`).
- `client`: Vite dev server served on `http://localhost:5173`.

Use `docker compose down -v` to tear down containers and volumes when desired.

## API overview
Base URL: `http://localhost:4000/api`

| Method | Path | Description |
| ------ | ---- | ----------- |
| POST | `/auth/register` | Register a new admin/recruiter (for initial bootstrap) |
| POST | `/auth/login` | Login and receive a JWT |
| GET | `/applications` | List applications (supports `stage`, `search`, `limit`) |
| POST | `/applications` | Create a new application record |
| GET | `/applications/:id` | Fetch a specific application |
| PUT | `/applications/:id` | Update fields and optionally move stages |
| DELETE | `/applications/:id` | Delete an application |
| GET | `/analytics/funnel` | Stage counts, conversion %s, monthly timeline |
| GET | `/analytics/sources` | Source breakdown counts |

All `/applications` and `/analytics` routes require a `Bearer` token returned from `/auth/login`.

## Tech stack
- **Backend:** Node.js 20, Express 4, MongoDB (Mongoose 8), JWT (jsonwebtoken), Zod validation, bcryptjs, Nodemon for dev.
- **Frontend:** React 18, React Router 6, Axios, Vite, PropTypes.
- **DevOps:** Docker Compose, Mongo official image, environment templating.

## Scripts reference
| Location | Script | Purpose |
| --- | --- | --- |
| `server` | `npm run dev` | Start Express with Nodemon |
| `server` | `npm run start` | Start Express in production mode |
| `server` | `npm run seed` | Seed Mongo with admin + sample applications |
| `client` | `npm run dev` | Start Vite dev server |
| `client` | `npm run build` | Production build |
| `client` | `npm run preview` | Preview production build |

## Seed data
Running `npm run seed` prints login credentials. Defaults:
- **Email:** `admin@example.com`
- **Password:** `Admin123!`
- **Sample applications:** 3 candidates at varying stages with history for analytics demos.

## Next steps
- Extend the React dashboard with charts (e.g., Recharts) powered by `/analytics` data.
- Add role-based restrictions (admins vs recruiters) and invite flows.
- Deploy the stack using a managed Mongo service plus Docker images built from the included Dockerfiles.
