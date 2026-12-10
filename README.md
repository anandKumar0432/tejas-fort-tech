# Tejas Fort Tech website (Next.js 14 + Tailwind CSS)

## Run locally
npm install
npm run dev        # open http://localhost:3000

## Deploy
- Vercel: push this folder to GitHub, import it on vercel.com, click Deploy, then add your domain.
- Any hosting (Hostinger, GoDaddy cPanel): run `npm run build`, then upload everything inside the `out/` folder to `public_html`.

## Edit content
All text (services, contacts, team, full form) lives in `lib/data.js`.
Logo: `public/logo.png`.

## Contact form
Uses FormSubmit. After going live, submit the form once and click "Activate" in the email sent to info.tejasforttech@gmail.com.
