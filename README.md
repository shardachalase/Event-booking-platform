# Eventora - Full-Stack Event Booking Platform

Eventora is a full-stack MERN application that allows users to seamlessly browse, register, and pay natively without any third party tools. It features an administrative dashboard for event organizers to create and manage free and paid events. All bookings can be managed manually by an admin to handle payments directly.

## Features
- **User Authentication**: Register and sign in directly with an email address and password, secured with JWT and bcrypt.
- **Role-Based Access**: 
  - **Admin**: Create, edit, and delete events. Confirm and reject all incoming booking requests, mark them as 'Paid' or 'Not Paid'. Access is strictly locked to database-flagged users only.
  - **User**: Browse events, submit ticket booking requests, view personal dashboard pending status, and cancel bookings.
- **Event Management**: Create free and paid events with detailed descriptions, external image URLs, dates, categories, and seating capacity.
- **Smart Booking System**:
  - Authenticated users can submit booking requests directly.
  - All booking requests (both free and paid) enter a secure 'Pending' queue for Admin verification.
  - Seat availability accurately updates and securely validates against overbooking logic.
- **Admin Analytics Dashboard**: Track live data such as Pending Requests, Total Revenue, and Total Confirmed Paid Clients directly from the admin panel.
- **Sleek UI/UX**: Built entirely with React, Tailwind CSS, and polished with micro-interactions.

---

## 🚀 Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.
You will also need a MongoDB database (e.g., [MongoDB Atlas Free Tier](https://www.mongodb.com/cloud/atlas/register)).

### 1. Environment Variables Configuration
Copy `server/.env.example` to `server/.env`. The default database URL expects MongoDB
to be installed and running locally. To use MongoDB Atlas instead, replace `MONGO_URI`
with your Atlas connection string. Set a private JWT secret and keep `server/.env` out
of version control:
```env
MONGO_URI=mongodb://127.0.0.1:27017/eventora
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

For a machine-specific local database override, put `MONGO_URI` in `server/.env.local`.
That ignored file is loaded before `server/.env` and is never committed.

### 2. Install and run in development

```bash
npm run install:all
npm run dev
```

- `npm run dev` starts the API and Vite frontend. Open the URL printed by Vite.
- The Vite development server proxies `/api` requests to `http://127.0.0.1:5000`.
- The API starts only after MongoDB connects; connection problems are reported in the terminal.

### 3. Build and run for production

```bash
npm run build
npm start
```

The Express server serves the built frontend and API from the same origin. For a separately
hosted frontend, set `VITE_API_BASE_URL` at build time and set `CLIENT_URL` on the API server.
