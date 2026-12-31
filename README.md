# Inquato website

Next.js 16 (App Router), React 19, TypeScript and Three.js.

Themes: light is the default, dark (deep navy) is optional. Both use the logo blue with teal as the second colour. Colours are variables at the top of `app/globals.css`. The hero animation is `components/NeuralBrain.tsx`.

## Run it
Needs Node.js 20.9 or newer.

    npm install
    npm run dev          # http://localhost:3000

    npm run build && npm start   # production

## Before you publish
- [ ] `content/site.ts`: real email, careers email, phone, address, social links
- [ ] `.env.local` (copy `.env.example`): your domain and `CONTACT_WEBHOOK_URL`
- [ ] Contact form: without the webhook it shows a "send from your email app" link instead
- [ ] `content/services.ts`: confirm every service, tool and promise is true for your company
- [ ] `content/work.ts`: concept projects, labelled as such; swap in real work when you can
- [ ] `app/about`, `app/careers`, the home page FAQ and `content/posts.ts`: check the wording
- [ ] `app/privacy` and `app/terms`: starter text, needs legal review
- [ ] `public/brand/`: replace with vector (SVG) or high resolution logo files if you have them

Testimonials, team profiles and job openings stay hidden until you add entries in `content/site.ts`.

## Where things are
    app/          pages, styles (globals.css), contact API
    components/   header, 3D scenes, demos, form, search
    content/      editable text and data

## Deploy
Import the folder into Vercel (or any Node host) and set the two environment variables.
The form's rate limit is in memory, so use your host's firewall for stronger protection.
