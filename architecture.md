# CleanBengaluru Architecture

## System Overview

CleanBengaluru is split into two deployable apps:

- `client`: React + Vite single-page application deployed on Vercel.
- `server`: Express REST API deployed on Render or Railway.

The backend connects to PostgreSQL through Prisma ORM. The frontend communicates with the backend through Axios and stores the JWT in `localStorage` for session persistence.

```txt
Citizen/Admin Browser
        |
        | React Router + Axios
        v
Vercel Client App
        |
        | HTTPS /api/*
        v
Express API on Render/Railway
        |
        | Prisma Client
        v
PostgreSQL on Neon/Supabase/Railway
```

## Data Flow

### Report creation

1. User opens `/report`.
2. React form collects title, description, category, image, location, and address.
3. `ReportIssuePage` builds `FormData`.
4. Axios sends `POST /api/reports` with `Authorization: Bearer <token>`.
5. Express verifies JWT using `protect` middleware.
6. Multer validates and stores the uploaded image in `server/uploads`.
7. Zod validates report fields.
8. Prisma creates a `Report` linked to `reportedById`.
9. API returns the created report.
10. Frontend redirects to `/reports/:id`.

### Public browsing

1. User opens `/reports` or `/map`.
2. Frontend calls `GET /api/reports`.
3. Express builds a Prisma `where` clause from category, status, search, and nearby filters.
4. Prisma returns reports with reporter information.
5. React renders cards or OpenStreetMap markers.

### Admin status update

1. Admin opens `/admin`.
2. Protected route checks authenticated user role.
3. Admin changes status in the table.
4. Axios sends `PUT /api/reports/:id` with `{ status }`.
5. Backend verifies JWT and confirms `role === ADMIN`.
6. Prisma updates status and `updatedAt`.
7. Frontend updates the table row and analytics can be refreshed.

## Component Interaction

```txt
App.jsx
├── MainLayout
│   ├── Navbar
│   ├── LandingPage
│   ├── IssueFeedPage
│   ├── MapPage
│   ├── ReportDetailsPage
│   ├── LoginPage
│   └── RegisterPage
├── ProtectedRoute
│   └── ReportIssuePage
└── DashboardLayout
    ├── Sidebar
    ├── DashboardPage
    └── AdminPage
```

Shared frontend modules:

- `AuthContext`: current user, login, register, logout, persistent auth check
- `ThemeContext`: light/dark mode
- `services/api.js`: Axios instance and JWT interceptor
- `hooks/useReports`: report fetching with demo fallback
- `hooks/useAnalytics`: analytics fetching with demo fallback
- `hooks/useGeolocation`: browser geolocation helper
- `components/MapPanel`: React Leaflet map and custom markers
- `components/AnalyticsCharts`: Chart.js category/status charts

## Authentication Flow

1. User submits login or register form.
2. Backend validates input with Zod.
3. Register hashes password with bcryptjs.
4. Login compares password with bcryptjs.
5. Backend signs JWT with `{ id, role }`.
6. Frontend stores token as `cleanbengaluru_token`.
7. Axios interceptor sends `Authorization: Bearer <token>`.
8. Protected backend routes decode token and attach `req.user`.
9. Admin-only routes additionally require `req.user.role === "ADMIN"`.

Security notes:

- Passwords are never returned by API responses.
- JWT secret is environment-only.
- Admin registration requires `ADMIN_INVITE_CODE`.
- CORS restricts browser origins using `CLIENT_URL`.
- Helmet and rate limiting are enabled.

## Prisma Workflow

Development:

```bash
cd server
npm run prisma:generate
npm run prisma:migrate
npm run seed
```

Production:

```bash
npx prisma generate
npx prisma migrate deploy
```

Prisma files:

- `prisma/schema.prisma`: source of truth for models/enums
- `prisma/migrations/20260519000000_init/migration.sql`: SQL migration
- `prisma/seed.js`: demo users and Bengaluru reports

## Database Schema

### User

Stores authentication and role information.

```txt
id        String primary key
name      String
email     String unique
password  String hashed
role      Role enum, default CITIZEN
createdAt DateTime
```

### Report

Stores civic complaint information.

```txt
id           String primary key
title        String
description  Text
category     Category enum
imageUrl     String nullable
latitude     Float
longitude    Float
address      String
status       Status enum, default PENDING
upvotes      Int
reportedById String foreign key
createdAt    DateTime
updatedAt    DateTime
```

Relationship:

```txt
User 1 ─── * Report
```

Indexes:

- `User.role`
- `Report.status`
- `Report.category`
- `Report.createdAt`
- `Report.reportedById`
- `Report.latitude, Report.longitude`

## Image Handling

The current implementation uses local Multer uploads:

- Accepted formats: JPEG, PNG, WEBP, GIF
- Max size: 5 MB
- Static path: `/uploads/<filename>`
- Public URL is generated from request host or `PUBLIC_UPLOAD_URL`

For production, Cloudinary or object storage is recommended because local files may be ephemeral on some hosting platforms.

## Nearby Issues

The backend supports approximate nearby filtering:

1. Receives `lat`, `lng`, and `radiusKm`.
2. Builds a latitude/longitude bounding box.
3. Uses Prisma filters to limit results.
4. Computes Haversine distance for returned reports.
5. Sorts results by distance.

For city-scale production, PostGIS would improve precision and performance.

## Deployment Topology

Recommended production setup:

```txt
Vercel
└── client
    └── VITE_API_URL=https://api-domain/api

Render/Railway
└── server
    ├── DATABASE_URL
    ├── JWT_SECRET
    ├── CLIENT_URL=https://vercel-domain
    └── ADMIN_INVITE_CODE

Neon/Supabase/Railway
└── PostgreSQL
```

## Scalability Notes

- Add Cloudinary/S3 for durable image uploads.
- Add Redis caching for analytics and hot public feed queries.
- Add PostGIS for geospatial queries.
- Add background jobs for notification delivery.
- Add audit logs for admin status changes.
- Add moderation tables for duplicate/fake report workflows.
