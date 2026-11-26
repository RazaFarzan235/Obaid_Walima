# Dr. Obaidullah & Sana Parveen – Walima Reception Invitation

Static React (Vite) site for the Walima reception invitation, using the same Royal Violet layout.

## Run

```bash
npm install
npm run dev       # development server
npm run build     # production build -> dist/ (static files, deployable anywhere)
npm run preview   # preview the production build
```

## Editing content

- Names, dates, venues, program, messages: `src/data/invitation.js`
- Colors / scratch-card palette: `src/data/theme.js`
- Media (envelope video, backgrounds, music): `public/media/`

## Structure

- `src/App.jsx` – page layout, music + scroll-lock logic
- `src/components/` – `Hero` (tap-to-open envelope), `ScratchCard`, `Countdown`, `Timeline`, `VenueSection`, ...
- `src/styles/invitation.css` – compiled Tailwind stylesheet taken from the original site (keeps the design identical)
