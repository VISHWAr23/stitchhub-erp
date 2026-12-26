# StitchHub ERP — Client (RKV TEX)

Progressive Web App for garment manufacturing and textile workforce management, built with **React**, **Vite**, and **Tailwind CSS**.

- **Live App:** https://stitchhub-jade.vercel.app
- **Backend Repository:** [`VISHWAr23/stitchhub-api`](https://github.com/VISHWAr23/stitchhub-api)

---

## Features

- **Role-Based Portals (`OWNER` / `WORKER`)**:
  - **Admin Dashboard:** Daily work logging, attendance tracking, worker management and per-worker profiles, export tracking, finance & home expense ledgers, financial analytics, and reports.
  - **Worker Portal:** Dedicated views for personal profile, logged daily work, and salary history.
- **PWA & Offline Support:** Configured with `vite-plugin-pwa` and Workbox (`NetworkFirst` caching for API requests and precached static assets).

---

## Tech Stack

- **Framework:** React 18, Vite 6, React Router v6
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **PWA:** `vite-plugin-pwa`, `workbox-window`

---

## Local Development

```bash
npm install
npm run dev
```

Available scripts:

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint checks
