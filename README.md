# influenX backend

Express REST API for influenX (users, events, and related integrations). Requires Node.js and MongoDB; copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`, and other values before starting.

```bash
npm install
npm start
```

By default the server listens on `PORT` from `.env`, or `3000` if unset.

## Screenshots

Responsive captures of the **`GET /api/events`** response in the browser (viewport only, no scrollbar). Dimensions: **desktop** 1440×900, **tablet** 768×1024, **mobile** 390×844.

### Desktop

![API events — desktop](./assets/api-events-desktop.png)

### Tablet

![API events — tablet](./assets/api-events-tablet.png)

### Mobile

![API events — mobile](./assets/api-events-mobile.png)
