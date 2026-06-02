# Dar um jeito

Dar um jeito is a React + Vite turf booking platform for football and cricket.

## Features

- User account/login form with name, email, and phone number.
- Football and cricket slot booking by plan, date, and time.
- Single, monthly, and yearly weekly booking plans.
- Slot availability checks with suggested alternate times.
- Simulated booking confirmation mail message after submission.
- Separate `/admin` route for listing, confirming, and releasing booking requests.
- Facilities and tournament listing sections using images from `public/images`.
- Component-level folder structure with styled-components style files.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploy To Vercel

1. Push this project to a Git repository.
2. Import the repository in Vercel.
3. Keep the framework preset as `Vite`.
4. Use `npm run build` as the build command.
5. Use `dist` as the output directory.

The included `vercel.json` rewrites all routes to `index.html`, so direct visits to
`/admin` work after deployment.

The current app is frontend-only. Connect a backend or serverless functions for real user
accounts, payment collection, email delivery, and persistent admin data.
