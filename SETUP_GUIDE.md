# Eventora Setup Guide

Eventora requires Node.js and a reachable MongoDB instance.

## Configure MongoDB

Copy `server/.env.example` to `server/.env`. The example uses a local MongoDB server:

```env
MONGO_URI=mongodb://127.0.0.1:27017/eventora
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

Local-only values in `server/.env.local` override `server/.env`. This file is ignored by
Git; use it for machine-specific settings without changing or committing credentials.

Start MongoDB locally, or replace `MONGO_URI` with your MongoDB Atlas connection string.
For Atlas, ensure the cluster is running and the current client IP is allowed in Network
Access. Keep `server/.env` private and use a strong, unique JWT secret.

## Install and run in development

From the project root:

```bash
npm run install:all
npm run dev
```

Open the frontend URL printed by Vite. Its development server proxies `/api` requests to
the backend on port 5000. The backend waits for MongoDB before it starts listening; if
connection fails, fix `MONGO_URI` and restart.

## Build and run for production

```bash
npm run build
npm start
```

The backend serves the built frontend and API from the same origin. If hosting the
frontend separately, set `VITE_API_BASE_URL` when building the client and set `CLIENT_URL`
on the API server to the frontend origin.

## Seed data

To load the sample users, events, and bookings into the configured database:

```bash
npm run seed --prefix server
```

The seed script clears existing users, events, and bookings before inserting sample
records. Only use it with a disposable development database.

## Test the API with Postman

Import `Eventora_Postman_Collection.json` into Postman. The collection covers registering
and logging in, creating events, booking, confirming, cancelling, and rejecting bookings.
