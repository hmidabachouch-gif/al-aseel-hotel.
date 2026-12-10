# Al Aseel Hotel, Doha

Official website for Al Aseel Hotel (فندق الأصيل): rooms, gallery, guest reviews, location and direct reservation.

Built with React, Vite, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install --legacy-peer-deps
npm run dev
```

## Build

```bash
npm run build   # output in dist/
```

## Where to edit content

Everything the hotel may want to change is in `src/data/hotelData.ts`:

- `HOTEL_PROFILE`: name, address, rating
- `ROOM_OPTIONS`: rooms and nightly rates
- `INITIAL_PHOTOS` / `HOTEL_IMAGES`: gallery photos (files in `public/assets/`)
- `INITIAL_REVIEWS`: guest reviews (only 4 and 5 star reviews are shown)
- `NEARBY_LANDMARKS`: places near the hotel
- `SITE_CONFIG`: WhatsApp number, phone, optional email, map location, video

## Reservations

The reservation form opens WhatsApp with the guest's details pre-filled and sends it to
`SITE_CONFIG.whatsappNumber`. Confirm that number with the hotel before going live.

## Video tour

Put the file at `public/videos/tour.mp4` (and optionally `public/videos/tour-poster.jpg`),
then set `hasVideo: true` in `SITE_CONFIG`.

## Deploy

Works on Netlify, Vercel or GitHub Pages. Build command `npm run build`, publish folder `dist`.
