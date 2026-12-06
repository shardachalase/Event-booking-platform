# Eventora — Browse-Only Demo

The default Eventora run mode is a frontend-only demo with sample event listings and
details. Searching and browsing work without a backend or MongoDB. Account creation,
sign-in, bookings, and payments are intentionally disabled.

## Run the demo

Requirements: Node.js and npm.

```bash
npm run setup
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The root
`npm run dev` command starts only the frontend and does not connect to MongoDB.

To build and preview the static demo:

```bash
npm run build
npm start
```

## Optional original backend

The Express/MongoDB backend remains available with `npm run dev:server`, but it is not
used by the browse-only demo. Starting it requires a valid MongoDB URI and server
environment configuration.
