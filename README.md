# Pasumai Caterers - React + Vite website

Bilingual (English + Tamil) catering website with a customisable menu -> WhatsApp order flow and Inno Hall booking.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

* `src/data/site.js` - name, phone numbers, **WhatsApp number**, address, email, Inno Hall details (capacity / photos), gallery
* `src/data/menus.js` - every menu, one line per dish: `English | தமிழ்`
* `src/pages/Menu.jsx` - tick dishes (per dish, or "Select all" per menu)
* `src/pages/Order.jsx` - review the customised menu, customer details -> opens WhatsApp with the full order
* `src/pages/Hall.jsx` - Inno Hall page + booking form -> opens WhatsApp (can attach the customised menu)
* `src/styles.css` - colour palette in the `:root` variables at the top
* Selected dishes are remembered in the browser (localStorage)
* `vercel.json` makes routes like /menu work on Vercel
