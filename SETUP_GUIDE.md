# Eventora Demo Setup

The default Eventora app is a browse-only frontend demo. It displays sample events and
event details without an API or database. Registration, sign-in, bookings, and payments
are disabled.

## Run locally

From the project root:

```bash
npm run setup
npm run dev
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

## Build and preview

```bash
npm run build
npm start
```

`npm start` previews the built frontend. The optional Express/MongoDB backend can be
started separately with `npm run dev:server`, but it is not needed for this demo.
