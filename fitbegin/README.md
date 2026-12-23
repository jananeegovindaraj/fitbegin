# FitBegin Home Page
## Overview
Responsive recreation of the reference fitness club home page.
## Technology
Next.js 15 (App Router), React 19, plain CSS, Exo font via next/font.
## Setup
Requires Node.js 20+.
- Install: `npm install`
- Development: `npm run dev` (http://localhost:3000)
- Build: `npm run build`, then `npm start`
## Deployment
Push to GitHub, import the repository at vercel.com/new, keep the defaults and deploy.
## Environment configuration
No environment variables are needed.
## Dependencies
next, react, react-dom
## API
`POST /api/subscribe` with JSON `{ "email": "name@example.com" }`.
200: `{ "message": "You are on the list." }`; 400: `{ "message": "Enter a valid email address." }`.
The address is validated but not stored.
## Assumptions
- Screenshots of the reference are the design source.
- Reference copy is kept as shown, including the car-themed footer, the golf links and "FTAN".
- Buttons without a destination open a placeholder dialog.
## Known limitations
- Images and facility icons are cropped from screenshots, so they look soft on large screens. Replace files in `public/img` with originals.
- Some icons, the hero watermark text and decorative shapes are simplified or omitted.
- Tablet and mobile layouts are inferred, as the reference shows desktop only.
