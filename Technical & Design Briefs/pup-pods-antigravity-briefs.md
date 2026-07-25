# Pup Pods — Antigravity Prompts

Two prompts, meant to be pasted separately into Antigravity. Run the Technical Brief first to scaffold the app, then the Design Brief to style it.

---

## PROMPT 1 — TECHNICAL BRIEF

Build a marketing/waitlist website for **Pup Pods**, a startup concept for app-controlled, climate-regulated, UVC-sterilized dog holding pods placed outside retail locations where dogs aren't allowed. This is a portfolio/demo project — functional but scoped for a single-audience (dog owner) marketing site, not a full product.

### Stack
- **Next.js 14+ (App Router)**, React, TypeScript
- **Supabase** — Postgres table for waitlist emails only (no auth needed for this scope)
- **Tailwind CSS** for styling
- Deploy target: Vercel (static/ISR where possible, no unnecessary server load)
- No client-side state management library needed — this app has no complex state. Use React state/hooks only.

### Site architecture — 6 pages
Use Next.js App Router file-based routing:
- `/` — Home
- `/how-it-works` — How It Works
- `/locations` — Locations/Cities
- `/about` — About
- `/host` — For Hosts (retail business partners)
- `/waitlist` — Waitlist signup

Shared layout: persistent header (logo left, nav links center/right: Home, How It Works, Locations, About, with a "Join Waitlist" CTA button always visible top-right) and footer (logo, nav links repeated, copyright, plus a small "Are you a business? Partner with us →" link to `/host` — no social links needed for this scope) across all pages. The `/host` page is intentionally NOT in the primary header nav — it's a footer-only link so the header stays focused on the dog-owner audience.

### Page-by-page breakdown

**Home (`/`)**
1. **Hero section** (full viewport height on desktop, min 80vh on mobile): Large headline ("Where dogs wait, without waiting"), one-line subhead, single primary CTA button ("Join the Waitlist") linking to `/waitlist`. Hero image/illustration positioned right on desktop (50/50 split with text), stacked below text on mobile. No background video — static image or illustration only.
2. **Problem statement section**: Centered text block, max-width 700px, 2-3 sentences on the "can't bring your dog inside" pain point. No imagery needed here — this is a text-breathing-room section.
3. **Feature highlights section**: 3-column grid on desktop (stacks to 1 column on mobile), each column = icon (top) + feature title (bold, below icon) + 1-sentence description (below title). Three features to feature: Climate Control, UVC Sterilization, App-Based Check-In. Equal height cards, equal spacing.
4. **How it works teaser**: 3-step horizontal process strip (numbered 1-2-3, icon + short label each, connected by a thin line/arrow between steps on desktop, stacked vertically with the connecting line rotated on mobile). Below the strip, a "See full details" text link to `/how-it-works`.
5. **Secondary CTA band**: Full-width colored section, centered text ("Ready for stress-free errands?") + waitlist CTA button. This is the last section before footer.

**How It Works (`/how-it-works`)**
1. **Page header**: Headline + one-sentence subhead, centered, no image.
2. **Step-by-step flow** (this is the core content — give it room): 4 steps, each as a horizontal row alternating image-left/text-right, then text-left/image-right for the next, and so on (zigzag layout). Each row: step number badge, step title, 2-3 sentence description, supporting icon or illustration. The four steps:
   - Step 1: Open the app, find the nearest pod (mention: real-time geomapped availability)
   - Step 2: Reserve your pod (mention: dual QR/unit-number entry for check-in)
   - Step 3: Check in your dog (mention: live webcam feed so you can check on them, climate control activates automatically)
   - Step 4: Get notified and pick up (mention: dog dryer mode with weather-API integration for wet/cold days, e-signature waiver completed at signup covers this session)
3. **Feature grid (detailed)**: Below the step flow, a denser 2-column grid (1 column mobile) listing the remaining features as icon+title+description cards: Recurring Bookings, Treat Add-Ons, Vaccination Record Requirements (one-time at signup), Loyalty Punchcard, Live Webcam Monitoring, Real-Time Availability Map. Each card compact — icon left, text right, not stacked.
4. **Closing CTA**: Same style secondary CTA band as Home, links to `/waitlist`.

**Locations (`/locations`)**
1. **Page header**: Headline ("Where we're headed") + subhead explaining these are planned pilot cities, not live yet.
2. **City cards — 3 cards, one each for Seattle, Austin, Vancouver**: Grid layout, 3 columns desktop / 1 column mobile. Each card: city image/skyline (top), city name (bold heading), 2-sentence description of why this city was chosen (rain frequency + pet spend for Seattle; extreme heat exposure for Austin; precipitation volume for Vancouver), a status badge ("Planned Pilot Location" — same badge styling on all three, no ranking implied visually even though Seattle was the top-ranked city in research).
3. **Closing text block**: Centered, 1-2 sentences — "more cities coming as we grow" — plus waitlist CTA button.

**About (`/about`)**
1. **Page header**: Headline + subhead.
2. **Mission statement block**: Single centered text column, max-width 650px, 2-3 short paragraphs. Generic mission-driven language — no founder personal narrative. Core thesis to convey: dogs are treated like family members now, and the errands-with-a-dog problem deserves a solution built with the same care as any family-safety product. Do not mention Bergen, Norway, or specific inspiration sources — keep this abstracted to a general mission statement.
3. **Values row**: 3-column icon+label+short-description row (no images), e.g., Safety First, Built for Real Life, Designed with Care. Compact, no borders between columns — just even spacing.
4. **Closing CTA**: Same secondary CTA band pattern.

**Host (`/host`)** — audience: retail business owners considering hosting a pod, not dog owners
1. **Page header**: Headline distinct from the owner-facing tone ("Bring more customers to your door") + subhead clarifying this page is for business owners/retailers interested in hosting a pod.
2. **Value proposition grid**: 3-column grid on desktop (1 column mobile), same card pattern as Home's feature grid (icon top, title, 1-sentence description below), covering: Increased Foot Traffic, Customer Satisfaction & Loyalty, Co-Marketing Opportunities. Keep this grid visually consistent with the Home feature grid so the design system feels unified, even though the audience differs.
3. **How hosting works — 3-step strip**: Same horizontal numbered process pattern as Home's "how it works teaser" (apply → install → earn/benefit), reusing the same component for design consistency.
4. **Host dashboard preview section**: Text block (no need for a real screenshot/mockup at this scope) describing what a host gets access to: foot traffic data, revenue share visibility, maintenance alerts, occupancy stats, co-marketing tools. Present as a simple 2-column list (icon + label) rather than a full feature grid — this is supporting detail, not a primary sell.
5. **Closing CTA — distinct from owner CTA**: Button reads "Apply to Host a Pod" (NOT "Join the Waitlist" — this is a clearly different action/audience), linking to a simple mailto: link or a lightweight inline form capturing business name + email only (does not need its own Supabase table for this scope — mailto: link is sufficient given the low expected volume of a portfolio project; if you want it in Supabase, add a second table `host_inquiries` with the same schema pattern as `waitlist_signups`).

### Host inquiry handling (if using Supabase instead of mailto:)
- Optional second table: `host_inquiries` (`id` uuid primary key default gen_random_uuid(), `business_name` text not null, `email` text not null, `created_at` timestamp default now())
- Same RLS pattern as `waitlist_signups`: anonymous insert-only, no public read
- Only add this if you want the host page to feel equally "real" as the waitlist — otherwise mailto: is sufficient and simpler for portfolio scope

**Waitlist (`/waitlist`)**
1. **Page header**: Headline ("Be the first to know") + subhead.
2. **Signup form** (centered, max-width 450px, single column): Single email input field + submit button ("Join Waitlist"). No name field, no city/zip field — email only, per scope.
3. **Form behavior**:
   - Client-side email format validation before submit
   - On submit: insert into Supabase `waitlist_signups` table (columns: `id` uuid primary key default gen_random_uuid(), `email` text unique not null, `created_at` timestamp default now())
   - Handle duplicate email gracefully (friendly inline message: "You're already on the list!" — not a hard error)
   - On success: replace form with a confirmation state (checkmark icon + "You're on the list!" message) in the same layout position — don't redirect, keep it on-page
   - Loading state on the button while submitting (disable button, show spinner or "Joining...")
4. **Below the form**: Small reassurance text ("No spam, just launch updates.") directly under the form, small font, muted color.

### Supabase setup
- Single table: `waitlist_signups` (schema above)
- Row Level Security: enable RLS, allow anonymous INSERT only (no SELECT/UPDATE/DELETE from client)
- Use `@supabase/supabase-js` client, environment variables for URL/anon key (`.env.local`, not committed)

### Data flow
- All pages except `/waitlist` are fully static (no data fetching) — use static generation
- `/waitlist` is the only page with client-side interactivity and a network call (Supabase insert)
- No API routes needed — Supabase client can be called directly from the client component for this simple insert (acceptable for a portfolio-scope project since RLS restricts to insert-only)

### Third-party services / integrations
- Supabase (waitlist storage) — only real integration required
- No email service (e.g., Resend/SendGrid) needed for this scope — no confirmation emails required
- No analytics integration required unless you want to add Vercel Analytics (optional, mention as a nice-to-have, not required)

### Security
- RLS locked to insert-only on `waitlist_signups`, no public read access
- No auth system needed for this scope — do not scaffold Supabase Auth
- Environment variables for Supabase keys, never hardcoded
- Basic honeypot field (hidden input) on the waitlist form to reduce bot spam — simple, no CAPTCHA needed for portfolio scope

### Performance / technical fit notes
- Static generation for all marketing pages keeps this fast and cheap to host — no server-side rendering needed since content doesn't change per-request
- No local storage needed — there's no session state worth persisting client-side for this scope
- Images: use Next.js `<Image>` component throughout for automatic optimization
- This is intentionally lightweight — resist the urge to add a CMS, blog engine, or auth for a portfolio-scope waitlist site

---

## PROMPT 2 — DESIGN BRIEF

Design direction for the **Pup Pods** website: **"Modern Den"** — calm, premium, minimalist. This should feel like a thoughtfully designed product for people who take their dog's wellbeing seriously — closer to a boutique baby-product brand than a generic pet-startup landing page. Confident whitespace, not busy or cutesy.

### Color palette
- **Primary/base**: Warm off-white / cream background (not stark white) — e.g., `#FAF7F2` or similar warm neutral
- **Ink/text**: Deep charcoal, near-black but warm-toned, not pure `#000` — e.g., `#2B2622`
- **Primary accent**: Deep forest green or muted sage — e.g., `#3F5D48` — used for primary CTAs, links, icons
- **Secondary accent**: Warm terracotta or clay — e.g., `#C97C5D` — used sparingly for highlights, badges, hover states
- **Muted/support**: Soft warm gray for secondary text, borders, dividers — e.g., `#8C8479`
- Avoid: bright primary blues, playful pastels, anything that reads as "app icon" bright. This is a calm, premium palette — think high-end pet product packaging, not a mobile game.

### Typography
- **Headings**: A refined serif or high-contrast sans-serif with personality — e.g., a serif like "Fraunces" or "Lora" for a warm, premium feel, or a distinctive sans like "General Sans" if serif feels off-brand. Avoid generic system fonts for headings.
- **Body**: Clean, highly legible sans-serif — e.g., "Inter" or "Public Sans" — for all body copy, form labels, and UI text
- **Hierarchy**: Generous size jump between H1 and body (H1 large and confident, not timid), consistent scale (H1 → H2 → H3 → body → small), generous line-height on body copy (1.6–1.7) for a relaxed, unhurried reading feel
- **Weight**: Favor regular/medium weights over heavy bold except for H1 and CTA buttons — restraint is part of the "calm" feeling

### Imagery direction
- Photography/illustration style: warm, natural light, real-feeling (not overly staged or corporate stock-photo). If using illustrations instead of photos, keep them simple, single-color-line or two-tone, matching the muted palette — no cartoonish or overly playful dog illustrations.
- Dogs shown should look relaxed and comfortable, never anxious or in a cage-like frame — reinforce the "calming den" concept, not a "storage unit" concept
- City images on Locations page: skyline or neighborhood shots with warm tone grading to match palette, not generic stock cityscapes
- No stock icons that look like generic Bootstrap/Material defaults — use a consistent icon set (e.g., Lucide or Phosphor icons, outlined style, consistent stroke width) throughout

### Content hierarchy
- Every page leads with a single clear headline and one supporting subhead — no competing messages above the fold
- CTAs are singular and consistent in language throughout the site: always "Join the Waitlist" / "Join Waitlist" — don't vary the CTA wording between pages
- Secondary information (feature details, step explanations) is always visually subordinate to primary headlines — smaller type, muted color, more whitespace around it
- Badges (like "Planned Pilot Location") should be low-key — outlined pill shape, small type, accent color border, not a loud filled badge
- The `/host` page should feel like the same design system speaking to a different audience, not a different site: same palette, type scale, spacing, and component patterns (grid cards, process strip, CTA band) as the rest of the site. Only the copy tone shifts slightly toward business language (traffic, revenue, partnership) — the visual language stays identical. The "Apply to Host a Pod" CTA should use the same button styling as "Join the Waitlist" (same size, shape, weight) but is visually distinguishable only by label text, not by a different color treatment — this keeps the brand system unified rather than implying two separate products.

### Spacing
- Generous vertical rhythm between sections — think 96–128px section padding on desktop, scaling down to 48–64px on mobile, never cramped
- Consistent max-width content container (e.g., 1200px) with comfortable side padding (24px mobile, 64px+ desktop)
- Cards and grid items: consistent internal padding (24–32px), consistent gap between grid items (24–32px) — nothing should feel tight or crowded
- Let whitespace do the work of separating sections rather than heavy borders or background color changes — use color-block sections sparingly (e.g., only the CTA bands) to keep the "calm" feeling

### Responsive behavior
- Mobile-first: all multi-column layouts (feature grids, step flows, city cards) collapse to single column, full-width cards
- Zigzag "How It Works" rows collapse to a single stacked column on mobile: image always above text (not beside), same order as desktop reading order
- Header nav collapses to a hamburger menu below 768px, with the "Join Waitlist" CTA remaining visible/accessible even in the collapsed state (either outside the hamburger or as the top item in the mobile menu)
- Touch targets (buttons, nav links) minimum 44px tap height on mobile
- Typography scales down proportionally — H1 should never overflow or wrap awkwardly on small screens; test at 375px width minimum

### Brand constraints
- No cutesy/punny copy — the brand voice is "fun but professional," meaning warm and approachable, not jokey or meme-driven. Avoid dog puns in headlines or CTAs.
- No bright, saturated "startup" gradients or neon accents anywhere
- Consistent border-radius scale across buttons, cards, and inputs (pick one system — e.g., 8px small elements, 16px cards — and use it everywhere, don't mix sharp and rounded corners)
- Logo/wordmark: assume a simple wordmark treatment for this scope (no complex logomark needed) — style it in the heading typeface, primary accent green
