# Sulav Thakur — Personal Portfolio

Personal portfolio for **Sulav Thakur** — Developer & Creative Technologist based in Kathmandu, Nepal.

Built on top of the open-source MIT foundation of [yass-gr/portfolio-2026](https://github.com/yass-gr/portfolio-2026), preserving its liquid-glass UI, Matter.js physics sandbox, GSAP ScrollTrigger animations, Framer Motion transitions, Lenis smooth scrolling, preloader, and dark/light theme system.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript 5
- **Styling:** Tailwind CSS 4, self-hosted fonts (`Expose`, `Clash Grotesk`, `Panchang`)
- **Animations & Smooth Scroll:** GSAP 3 + ScrollTrigger, Framer Motion 12, Lenis 1
- **Physics Playground:** Matter.js 0.20 + `poly-decomp`
- **Contact Delivery:** Resend API (`app/api/contact/route.ts`) with validation, honeypot, timing check, and rate limiting
- **Testing:** Vitest 4 + Testing Library (`jsdom`)

---

## Local Development

### Prerequisites

- **Node.js** 20+ and **npm**

### 1. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your Resend API key to enable server-side contact email delivery:

```bash
cp .env.example .env.local
```

```env
RESEND_API_KEY=re_your_api_key_here
CONTACT_TO_EMAIL=sulavthakur83@gmail.com
CONTACT_FROM_EMAIL="Sulav Thakur Portfolio <onboarding@resend.dev>"
NEXT_PUBLIC_SITE_URL=https://sulav-portfolio.vercel.app
```

> **Note:** Until `RESEND_API_KEY` is configured with a real key from [Resend](https://resend.com/api-keys), submitting the contact form returns a clear `503` message advising direct email rather than simulating delivery.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

```bash
npm run typecheck   # Run TypeScript compiler check
npm run lint        # Run ESLint
npm run test        # Run Vitest unit & responsive layout tests
npm run build       # Build for production
npm start           # Start production server
```

---

## Replacing Placeholders with Real Assets

See [public/assets/README.md](public/assets/README.md) for instructions on swapping in:

- Your profile photograph (`public/assets/profile/`)
- Screenshots and optional `.webm` showcase clips for the five featured repositories (`public/projects/<slug>/`)

Centralized profile, social links, SEO metadata, and project definitions live in [lib/site-config.ts](lib/site-config.ts).

---

## Deploying to Vercel (Free Tier)

1. Push this `sulav-portfolio` directory to a GitHub repository.
2. Go to [Vercel](https://vercel.com/new) and import the repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Add Environment Variables in **Project Settings → Environment Variables**:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` (`sulavthakur83@gmail.com`)
   - `CONTACT_FROM_EMAIL` (your verified Resend sender or `onboarding@resend.dev` for testing)
   - `NEXT_PUBLIC_SITE_URL` (your assigned `.vercel.app` URL)
5. Deploy!

---

## Attribution & License

Original architecture, liquid-glass components, Matter.js gravity wrapper, and animations were created by **Yassine Grairi** in [yass-gr/portfolio-2026](https://github.com/yass-gr/portfolio-2026) under the MIT License.

Licensed under the [MIT License](LICENSE).
