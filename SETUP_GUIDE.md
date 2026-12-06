# Eventora Setup Guide

## Prerequisites

- Node.js 18 or newer and npm
- A running MongoDB instance, either local or on MongoDB Atlas

## Install

From the project root:

```bash
npm run setup
```

Copy `server/.env.example` to `server/.env` (or `server/.env.local`) and set your own
values. The server loads `.env.local` before `.env`; update an existing `.env.local` if
it contains old settings.

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/eventora
JWT_SECRET=replace_with_a_long_random_secret
```

Set `JWT_SECRET` to a long, unique random value. To use Atlas, replace the local
`MONGO_URI` with the cluster's driver connection string and add your current IP in
Atlas Network Access. Do not commit environment files or share database credentials.

## Start the application

```bash
npm run dev
```

Open `http://localhost:5173`. The API runs on port 5000 and reports database readiness
at `http://localhost:5000/api/health`. If the health check is unavailable, verify that
MongoDB is running and that the URI, credentials, and Atlas IP access are correct.

## Promote an administrator

Create an account through the app, then run:

```bash
node .\server\scripts\promote-admin.js your-email@example.com
```

This updates only the matching existing account's role. Sign out and sign back in to
refresh the account token.

## Production

Build the client and start the Express server:

```bash
npm run build
npm start
```

Set `MONGO_URI`, `JWT_SECRET`, `PORT`, and `CLIENT_URL` in the deployment environment.
Booking payment statuses are manually managed; no payment processor is integrated.
