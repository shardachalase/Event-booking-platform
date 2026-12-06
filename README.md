# Eventora

Eventora is a full-stack event management platform for discovering events, requesting
bookings, managing event listings, and handling customer inquiries.

## Features

- Event discovery with title search and event detail pages
- Account registration, sign-in, and personal booking history
- Admin event creation, editing, and deletion
- Booking review, confirmation, and cancellation with seat availability tracking
- Contact form with messages available to administrators
- Role-protected administrative routes

Booking payment status is recorded manually by an administrator. The application does
not currently integrate a payment processor.

## Requirements

- Node.js 18 or newer and npm
- MongoDB locally or an accessible MongoDB Atlas cluster

## Setup

Install dependencies from the repository root:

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

Use a unique, long random value for `JWT_SECRET`. For Atlas, use the connection string
from Atlas and allow the machine's IP address in Atlas Network Access. Keep environment
files and credentials private; they should never be committed.

## Run in development

```bash
npm run dev
```

This starts the Express API and Vite frontend together. Open
`http://localhost:5173`; the API health endpoint is `http://localhost:5000/api/health`.
The health endpoint returns HTTP 200 only after MongoDB is connected.

## Create an administrator

Register a normal account first, then promote that account using its email:

```bash
node .\server\scripts\promote-admin.js your-email@example.com
```

The script promotes only an existing account and does not alter events, bookings, or
other users. Restart or sign in again to receive a token with the administrator role.

## Production build

```bash
npm run build
npm start
```

The Express server serves the built frontend and API. Configure `MONGO_URI`,
`JWT_SECRET`, `PORT`, and `CLIENT_URL` in the deployment environment.
