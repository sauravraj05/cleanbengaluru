# CleanBengaluru

**Tagline:** Report local civic issues. Track public fixes. Build cleaner Indian cities.

CleanBengaluru is a full-stack civic issue reporting platform for Indian cities like Bengaluru. Citizens can report garbage overflow, potholes, waterlogging, broken streetlights, drainage issues, and illegal dumping with photos and location. Admins can triage reports, update statuses, delete fake reports, and review analytics.

## Features

- JWT authentication with citizen and admin roles
- Register, login, logout, persistent localStorage session
- Protected routes and role-based admin access
- Civic issue report form with image preview, Multer upload, geolocation, category, address, latitude, and longitude
- Public issue feed with search, category filter, status filter, sorting, pagination, and upvotes
- React Leaflet + OpenStreetMap issue map with category/status colored markers
- Citizen dashboard with profile, report counts, recent activity, and analytics
- Admin panel with report queue, status update, deletion, and Chart.js analytics
- PostgreSQL relational database with Prisma ORM, enums, indexes, migration SQL, and seed data
- Responsive Tailwind UI with dark mode, cards, badges, loading states, empty states, and skeleton loaders
- API examples and Postman collection
- Deployment-ready frontend and backend configuration

## Tech Stack

**Frontend:** React, Vite, Tailwind CSS, React Router DOM, Axios, React Leaflet, OpenStreetMap, React Hot Toast, Lucide React, Chart.js

**Backend:** Node.js, Express.js, PostgreSQL, Prisma ORM, JWT, bcryptjs, Multer, dotenv, cors, helmet, express-rate-limit, zod

**Deployment:** Vercel for frontend, Render/Railway for backend, Neon/Supabase/Railway PostgreSQL

## Folder Structure

```txt
cleanbengaluru/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vercel.json
├── server/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── seed.js
│   │   └── migrations/20260519000000_init/migration.sql
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── config/
│   ├── uploads/
│   ├── utils/
│   ├── tests/api-examples.http
│   ├── postman/CleanBengaluru.postman_collection.json
│   ├── server.js
│   └── package.json
├── .env.example
├── architecture.md
└── README.md
```

## Screenshots

Add screenshots after running locally:

- `screenshots/landing.png`
- `screenshots/feed.png`
- `screenshots/map.png`
- `screenshots/dashboard.png`
- `screenshots/admin.png`

## Local Setup

Requirements:

- Node.js 20+
- npm 10+
- PostgreSQL 14+

### 1. Install dependencies

```bash
cd cleanbengaluru
npm install
```

### 2. Configure PostgreSQL

Create a database named `cleanbengaluru` locally, or use a hosted database from Neon, Supabase, or Railway.

Copy server environment values:

```bash
cd server
cp .env.example .env
```

Set:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/cleanbengaluru?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
CLIENT_URL="http://localhost:5173"
ADMIN_INVITE_CODE="clean-admin-2026"
```

### 3. Run Prisma migration and seed

```bash
cd cleanbengaluru/server
npm run prisma:generate
npm run prisma:migrate
npm run seed
```

Seed accounts:

```txt
Admin: admin@cleanbengaluru.in / password123
Citizen: citizen@cleanbengaluru.in / password123
```

### 4. Configure frontend env

```bash
cd cleanbengaluru/client
cp .env.example .env
```

```env
VITE_API_URL="http://localhost:5000/api"
```

### 5. Start the app

Terminal 1:

```bash
cd cleanbengaluru/server
npm run dev
```

Terminal 2:

```bash
cd cleanbengaluru/client
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

### Auth

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Create citizen account, or admin with invite code |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/me` | Protected | Return current user |

### Reports

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/reports` | Protected | Create report with optional image |
| GET | `/api/reports` | Public | List reports with filters and pagination |
| GET | `/api/reports/analytics/summary` | Public | Report analytics summary |
| GET | `/api/reports/:id` | Public | Get report details |
| PUT | `/api/reports/:id` | Owner/Admin | Update report; status is admin-only |
| POST | `/api/reports/:id/upvote` | Protected | Add priority upvote |
| DELETE | `/api/reports/:id` | Admin | Delete fake or invalid report |

### Query examples

```txt
GET /api/reports?page=1&limit=9
GET /api/reports?category=WASTE&status=PENDING
GET /api/reports?search=Indiranagar
GET /api/reports?lat=12.9716&lng=77.5946&radiusKm=8
```

## Database Design

Models:

- `User`: id, name, email, password, role, createdAt
- `Report`: id, title, description, category, imageUrl, latitude, longitude, address, status, upvotes, reportedById, createdAt, updatedAt

Enums:

- `Role`: `ADMIN`, `CITIZEN`
- `Status`: `PENDING`, `IN_PROGRESS`, `RESOLVED`
- `Category`: `WASTE`, `POTHOLE`, `WATERLOGGING`, `STREETLIGHT`, `DRAINAGE`, `OTHER`

Relationship:

- One `User` has many `Report` records
- One `Report` belongs to one `User`

Indexes are added for role, status, category, createdAt, reportedById, and latitude/longitude.

## Testing and API Examples

- REST Client examples: `server/tests/api-examples.http`
- Postman collection: `server/postman/CleanBengaluru.postman_collection.json`
- Frontend smoke tests: `client/e2e/smoke.spec.js`

Run browser smoke tests:

```bash
cd cleanbengaluru/client
npx playwright install chromium
npm run test:e2e
```

Recommended manual checks:

- Register citizen, login, refresh, logout
- Create report with and without image
- Filter reports by category/status/search
- Upvote a report as logged-in user
- Login as admin and update status
- Delete a report as admin
- Verify map markers render for all reports

Handled edge cases:

- Missing or expired JWT
- Invalid login credentials
- Duplicate email registration
- Invalid report category/status
- Invalid latitude/longitude
- Non-image upload rejection
- Oversized image rejection above 5 MB
- Non-admin status update rejection
- CORS origin checks

## Deployment

### Frontend on Vercel

Root directory: `client`

Build settings:

```txt
Install command: npm install
Build command: npm run build
Output directory: dist
```

Environment variables:

```env
VITE_API_URL="https://your-render-or-railway-api.com/api"
```

The included `client/vercel.json` supports React Router SPA rewrites.

### Backend on Render

Root directory: `server`

Build command:

```bash
npm install && npx prisma generate && npx prisma migrate deploy
```

Start command:

```bash
npm start
```

Environment variables:

```env
NODE_ENV=production
DATABASE_URL="postgresql://..."
JWT_SECRET="long-random-secret"
CLIENT_URL="https://your-vercel-app.vercel.app"
ADMIN_INVITE_CODE="private-admin-code"
PUBLIC_UPLOAD_URL=""
```

`server/render.yaml` is included as a starting point.

### Backend on Railway

Root directory: `server`

Use `server/railway.json`, then set the same backend environment variables in Railway.

### PostgreSQL on Neon/Supabase/Railway

1. Create a PostgreSQL project.
2. Copy the pooled or direct connection string.
3. Set it as `DATABASE_URL` in backend hosting.
4. Run:

```bash
npx prisma migrate deploy
npx prisma db seed
```

For production, seed only demo data when needed.

## Future Scope

- Report assignment to ward officers
- Ward-level SLA timers and escalation
- SMS/WhatsApp notifications
- Cloudinary or S3 image storage
- Map clustering for high-volume cities
- Comment threads and official resolution proof
- Offline-first PWA reporting
- Moderation workflow for duplicate and fake reports
- Heatmaps by ward and category
- Multilingual UI for Kannada, Hindi, and English

## Resume Description

Built **CleanBengaluru**, a full-stack civic issue reporting platform using React, Vite, Tailwind CSS, Express, PostgreSQL, Prisma, JWT authentication, Multer uploads, React Leaflet maps, and Chart.js analytics. Implemented citizen reporting, image uploads, geolocation, public issue feed, status tracking, admin triage, role-based access, REST APIs, database migrations, seed data, and deployment-ready configuration for Vercel and Render/Railway.

## GitHub Repository Description

CleanBengaluru is a production-ready civic-tech web app for reporting and tracking urban issues in Indian cities, built with React, Express, PostgreSQL, Prisma, JWT auth, OpenStreetMap, and Chart.js.

## Suggested Improvements

- Replace local Multer uploads with Cloudinary for production durability.
- Add Playwright tests for login, report creation, admin status update, and map load.
- Add Redis caching for public analytics when report volume grows.
- Add a ward table and geospatial queries with PostGIS for precise nearby search.
