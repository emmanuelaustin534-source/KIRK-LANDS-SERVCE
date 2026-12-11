# Kirkland JP Services

A premium, 3D-animated website for a luxury chauffeur and airport transfer company serving all of California.
Built with Next.js (App Router), TypeScript (strict), Tailwind CSS v4, three.js / React Three Fiber, GSAP + ScrollTrigger, Framer Motion and Lenis. No backend and no database. Forms use Formspree.

## Quick start (Windows PowerShell)

### 1. Install the requirements
1. Install **Node.js LTS** from https://nodejs.org (20.9 or newer; 22 LTS is recommended).
2. Install **Git** from https://git-scm.com.
3. Install **VS Code** from https://code.visualstudio.com.
4. Close and reopen PowerShell, then check:
   ```powershell
   node -v
   npm -v
   git --version
   ```

### 2. Open the project
Unzip the folder. In VS Code choose **File > Open Folder** and pick `kirkland-jp-services`. Open the terminal with **Terminal > New Terminal**.

### 3. Install the VS Code extensions
VS Code will offer the recommended list (`.vscode/extensions.json`): ESLint, Prettier - Code Formatter, Tailwind CSS IntelliSense, Error Lens, Auto Rename Tag, Path Intellisense, Pretty TypeScript Errors and GitLens (optional). `.vscode/settings.json` turns on format on save.

### 4. Install and run
```powershell
npm install
Copy-Item .env.example .env.local
```
Open `.env.local` and fill in:

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ID` | The ID from your Formspree form URL (`https://formspree.io/f/<ID>`) |
| `NEXT_PUBLIC_BOOKING_URL` | The booking link. Default: `https://customer.moovs.app/kirkkland-jp-services/new/info` |
| `NEXT_PUBLIC_SITE_URL` | The live address, e.g. `https://www.example.com` (no trailing slash) |

Then start the site:
```powershell
npm run dev
```
Open http://localhost:3000. `NEXT_PUBLIC_` variables are visible to every visitor, so never put secrets in them. `.env.local` is never committed.

### 5. Editing content
All text lives in `src/data`. Components only read from these files.

| To change | Edit |
| --- | --- |
| Phone, email, booking link, socials, address text, trust points, why-choose points | `src/data/site.ts` |
| Menus and footer links | `src/data/nav.ts` |
| Services (4) | `src/data/services.ts` |
| Vehicles | `src/data/fleet.ts` |
| Airports | `src/data/airports.ts` |
| How It Works steps | `src/data/steps.ts` |
| Testimonials | `src/data/testimonials.ts` |
| FAQ | `src/data/faqs.ts` |
| Blog posts, and the blog on/off flag (`features.blog` in `site.ts`) | `src/data/posts.ts`, `src/data/site.ts` |
| About page wording | `src/app/about/page.tsx` and `about` in `site.ts` |
| Privacy and Terms | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |

**Change the phone or email:** edit `phoneDisplay`, `phoneHref`, `phoneE164` and `email` in `src/data/site.ts`. Every button, footer, JSON-LD block and mailto link updates.
**Change the booking link:** set `NEXT_PUBLIC_BOOKING_URL` (in `.env.local` and in Vercel) or edit the default in `site.ts`.
**Add an airport:** copy an entry in `src/data/airports.ts`, give it a new `slug`, name, code, intro, map position (`lat`/`lng`) and neighbours. Its page, menu entry, footer link, map pin, sitemap entry and social image are created automatically.
**Add a vehicle:** copy an entry in `src/data/fleet.ts`. Add `public/images/fleet/<slug>.jpg` for a photo (otherwise an illustration is shown). For a 3D model add a GLB (see `public/models/README.md`).
**Colours:** change them in one place only, `src/app/globals.css` inside `@theme`. (The social preview images in `src/lib/og.tsx` cannot read CSS variables, so three constants at the top of that file mirror the navy, deep blue and orange.)

### 6. Images, logo and 3D models
- Photos and the logo: see `public/images/README.md`.
- Optional GLB models: see `public/models/README.md`. Without them, built-in procedural 3D vehicles are used.

### 7. Before pushing
```powershell
npm run lint
npm run build
```
Both must finish with no errors.

### 8. Git and GitHub
```powershell
git init
git add .
git commit -m "Initial commit"
```
Create an **empty** repository on github.com (no README, no .gitignore), then:
```powershell
git remote add origin https://github.com/<your-user>/<your-repo>.git
git branch -M main
git push -u origin main
```
`.gitignore` already excludes `node_modules`, `.next` and `.env.local`.

### 9. Deploy on Vercel (free)
1. Sign in at https://vercel.com with GitHub.
2. **Add New > Project**, import the repository.
3. Under **Environment Variables** add `NEXT_PUBLIC_FORMSPREE_ID`, `NEXT_PUBLIC_BOOKING_URL` and `NEXT_PUBLIC_SITE_URL`.
4. Click **Deploy**. Every later `git push` to `main` redeploys.

**Custom domain:** Project > Settings > Domains > Add. At the domain registrar add the record Vercel shows (usually an `A` record `76.76.21.21` for the root domain and a `CNAME` to `cname.vercel-dns.com` for `www`; use the exact values Vercel displays). Then set `NEXT_PUBLIC_SITE_URL` to the new address and redeploy.

### 10. Troubleshooting
- **Port 3000 in use:** `npm run dev -- -p 3001`, or close the other terminal.
- **Strange errors after editing:** clear the cache: `Remove-Item -Recurse -Force .next`, then `npm run dev`.
- **Works locally, fails on Vercel (file not found):** file names are case-sensitive on Vercel. Make sure imports match the file name exactly.
- **Black or empty 3D canvas:** check that the browser supports WebGL2 and hardware acceleration is on. The site falls back to a static poster automatically.
- **"window is not defined":** browser-only code must run in a client component, inside `useEffect`, or be loaded with `next/dynamic` and `ssr: false`.
- **GLB not loading:** check the exact file name, that it is under 3 MB, and restart `npm run dev` (the model list is regenerated at start).
- **Slow 3D on a laptop:** the site picks a quality tier automatically. Turn on the OS power mode "best performance" and plug in the charger.
- **Image not updating:** hard refresh (Ctrl+Shift+R) and check the file name and extension.
- **Formspree not receiving:** check `NEXT_PUBLIC_FORMSPREE_ID`, confirm your email in Formspree, and check the spam folder. Restart `npm run dev` after editing `.env.local`.
- **Vercel build errors:** run `npm run build` locally first. Read the first error in the Vercel log; it is usually a casing or missing environment variable problem.

### 11. Client handover checklist
- [ ] Confirm every item in "Content to confirm with the client" below.
- [ ] Replace placeholder images and the logo.
- [ ] Test the booking link (opens in a new tab).
- [ ] Test both forms (contact and quote) and check the emails arrive.
- [ ] Check the `tel:` and `mailto:` links on a phone.
- [ ] Submit `https://<your-domain>/sitemap.xml` to Google Search Console.

## Content to confirm with the client
Everything not taken from the client's current site is marked `// OWNER_TO_CONFIRM` in code. Nothing below is a fact about the business: no years, ride counts, awards, licences, insurance, prices or statistics were invented. Pricing is always "Request a quote".

- `src/data/site.ts`: the extra "why choose us" points (flight monitoring, meet and greet, child seats on request); About page founder and team placeholders.
- `src/data/services.ts`: all extended wording (who it is for, what is included, how it works, FAQs) and the whole **Events and Special Occasions** service (weddings, proms, nights out, concerts, sports games, wine country trips).
- `src/data/fleet.ts`: vehicle features, "best for" lines and suited services (passenger and luggage counts and model names come from the client).
- `src/data/airports.ts`: "How pickups work at this airport" (generic, no terminal rules), popular destinations, intros and neighbour lists.
- `src/data/faqs.ts`: all 10 FAQ answers (booking, airports, luggage, delays, changes and cancellations, payment, child seats, corporate accounts, service area, contact). Check policies for delays, cancellations, payment and child seats.
- `src/data/testimonials.ts`: testimonial titles (blank on the old site, left empty).
- `src/data/posts.ts`: the 4 starter blog posts. Set `features.blog` to `false` in `site.ts` to hide the blog.
- `src/app/about/page.tsx`: mission, promise and "what to expect" wording.
- `src/components/ui/LegalPage.tsx`, `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`: generic templates. The client or a legal adviser must review them.
- The text wordmark in `src/components/ui/Logo.tsx` is a placeholder for the real logo.

## What is in the project
- 3D scenes (hero highway, pinned scroll journey, fleet turntable, California map, service objects, contact particles) are lazy-loaded with `next/dynamic` and have three tiers: **full**, **lite** and **static** (SVG poster with CSS parallax). The tier is chosen at runtime from WebGL2 support, reduced-motion, Save-Data, device memory and screen size. Scenes pause off-screen and never block touch scrolling.
- The Journey section pins on desktop and becomes a simple stacked layout on mobile and with reduced motion.
- SEO: Metadata API, canonical URLs, Open Graph images, sitemap, robots, JSON-LD (LocalBusiness, Service, FAQPage, BreadcrumbList).

## Scripts
| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run format` | Prettier |
