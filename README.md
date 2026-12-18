# Pasumai Caterers - React + Vite website

Bilingual (English + Tamil) catering website with a customisable menu -> WhatsApp order flow and Inno Hall booking.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

* `src/data/site.js` - name, phone numbers, **WhatsApp number**, address, email, website, map embed, Inno Hall details, starting gallery
* `src/data/menus.js` - every menu, one line per dish: `English | தமிழ்`
* `src/pages/Menu.jsx` - tick dishes (per dish, or "Select all" per menu)
* `src/pages/Order.jsx` - review the customised menu, customer details -> opens WhatsApp with the full order
* `src/pages/Hall.jsx` - Inno Hall page + booking form -> opens WhatsApp (can attach the customised menu)
* `src/styles.css` - colour palette in the `:root` variables at the top
* Selected dishes are remembered in the browser (localStorage)
* `vercel.json` makes routes like /menu work on Vercel

## Admin panel (MERN)

The menu and the gallery are now managed from **/admin** (React) backed by an Express + MongoDB API in `/server`.
The files in `src/data` are the starting content and the offline fallback - if the API is down the site still works.

### 1. Run the backend
```bash
cd server
cp .env.example .env      # set MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, CLIENT_ORIGIN
npm install
npm run seed              # one-time: loads the current menu into MongoDB
npm run dev               # API on http://localhost:5000
```
### 2. Run the website
```bash
npm run dev               # /api is proxied to localhost:5000
```
Open http://localhost:5173/admin and log in with ADMIN_EMAIL / ADMIN_PASSWORD.

### What the admin can do
* **Menu** - add / rename / delete categories, add / delete menus inside a category, add / edit / remove / reorder dishes
  (English + Tamil, optional sub items, welcome items), bulk-paste dishes as `English | தமிழ்` lines. Changes go live on **Save**.
* **Gallery** - the 10 built-in photos (`src/data/site.js` + `public/images`) are always shown on the website. Photos you upload here are saved in MongoDB and appear after the built-in ones; you can caption, reorder and remove them. Shown as a bento grid.

### Deploying
* Deploy `/server` on any Node host (Render, Railway, VPS) with the same env vars; use MongoDB Atlas for `MONGO_URI`.
  Set `CLIENT_ORIGIN` to the website address.
* On the website host (Vercel) add the env var `VITE_API_URL=https://<your-backend-url>` and redeploy.
* Gallery photos are stored in MongoDB, so they survive redeploys.
* Run `npm run seed:force` only if you want to wipe the database and reload the original content.
