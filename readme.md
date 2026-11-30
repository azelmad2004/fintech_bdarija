# FINTECH BDARIJA — Innovation f' Darija

A premium Moroccan digital editorial publication covering Fintech, Artificial Intelligence, Digital Economy, Banking & Payments, Startups, and Explainers in Moroccan Darija (RTL-first, mixed-direction Arabic/French/English typography), powered by **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Sanity CMS**.

---

## Brand Identity

- **Primary Burgundy:** `#8F010F`
- **Deep Burgundy:** `#65000A`
- **Warm White:** `#FAF8F5`
- **Soft Cream:** `#F2EDE7`
- **Main Text:** `#191919`
- **Secondary Text:** `#77716D`
- **Border:** `#E8E2DC`
- **Logo Assets:** `public/brand/logo.png`, `public/brand/logo-clean.png`, `public/brand/logo-light.png`, `public/brand/favicon.ico`

---

## Architecture & Key Routes

### Public Publication (`src/app/(website)/`)
- `/` — Editorial Homepage (Breaking bar, Hero lead story, Secondary featured, Trending numbered stories, Latest articles, Explainers showcase, Dynamic category directory, Editor's Picks, Newsletter, Footer)
- `/articles` — All published articles with dynamic category filters, search, sort (newest/oldest), featured toggle, and pagination
- `/articles/[slug]` — Full reading experience with breadcrumbs, cover image, author bio, publication & updated dates, reading time, Table of Contents, rich Portable Text, social sharing, previous/next navigation, related articles, JSON-LD (`NewsArticle`, `BreadcrumbList`)
- `/categories` — Category directory with counts and featured stories
- `/category/[slug]` — Articles filtered by category
- `/search` — Full-text search across title, subtitle, excerpt, body, tags, and categories
- `/authors` — Editorial team directory
- `/author/[slug]` — Author profile, social links, and published articles (private `email` is never exposed)
- `/about`, `/contact`, `/privacy`, `/terms`, `/editorial-policy` — Institutional & legal pages

### CMS & APIs
- `/studio` — Integrated **Sanity Studio** (`sanity.config.ts`) with custom Fintech Bdarija desk structure
- `/api/draft` — Protected Draft Mode preview entry (`/api/draft?secret=...&slug=...`)
- `/api/disable-draft` — Exits Draft Mode
- `/api/revalidate` — Protected On-Demand Revalidation webhook (`/api/revalidate?secret=...`)
- `/api/newsletter` — Server-side validated newsletter subscription endpoint
- `/api/contact` — Server-side validated editorial contact form endpoint
- `/sitemap.xml` & `/robots.txt` — Dynamic SEO sitemap and crawler directives

---

## Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in the variables inside `.env.local`:
- `NEXT_PUBLIC_SITE_URL=http://localhost:3000`
- `NEXT_PUBLIC_SANITY_PROJECT_ID=<your-project-id>`
- `NEXT_PUBLIC_SANITY_DATASET=production`
- `NEXT_PUBLIC_SANITY_API_VERSION=2026-01-01`
- `NEXT_PUBLIC_SANITY_STUDIO_URL=/studio`
- `SANITY_API_READ_TOKEN=<viewer-token>` *(required for Draft Preview)*
- `SANITY_API_WRITE_TOKEN=<editor-token>` *(required for `npm run seed` and newsletter storage)*
- `SANITY_PREVIEW_SECRET=<random-long-secret>`
- `SANITY_REVALIDATE_SECRET=<random-long-secret>`

> **Note:** Before connecting a Sanity Project ID, the public site displays clearly labeled **Demonstration Content** (`src/lib/demo-content.ts`), and `/studio` displays a setup guide. Once `NEXT_PUBLIC_SANITY_PROJECT_ID` is configured, real Sanity Content Lake data and the full Sanity Studio activate automatically.

### 3. Run Locally
```bash
npm run dev
```
- Public site: `http://localhost:3000`
- Sanity Studio: `http://localhost:3000/studio`

---

## Sanity CMS Setup & First-Admin Guide

1. Go to [sanity.io/manage](https://www.sanity.io/manage) and create a project (e.g., `fintech-bdarija`) with dataset `production`.
2. **CORS Origins:** In Sanity Manage → **API → CORS origins**, add:
   - `http://localhost:3000` *(Allow credentials: **Yes**)*
   - `https://your-production-domain.vercel.app` *(Allow credentials: **Yes**)*
3. **API Tokens:** In Sanity Manage → **API → Tokens**, create:
   - **Read Token** (Viewer role) → `SANITY_API_READ_TOKEN`
   - **Write Token** (Editor role) → `SANITY_API_WRITE_TOKEN`
4. **Seed Initial Content (12 Categories, Site Settings, Author, Starter Article):**
   ```bash
   npm run seed
   ```
   *(Make sure `.env.local` values are loaded in your shell environment, or pass them inline.)*
5. **First Admin Sign-In:** Visit `/studio`, sign in with the Google/GitHub/email account associated with your Sanity project, and invite additional editors under Sanity Manage → **Members**.

---

## Draft Preview & On-Demand Revalidation

### Editorial Draft Preview
Unpublished drafts (`status: "draft"` or `status: "scheduled"`) are **strictly hidden** from public queries.
To preview an unpublished article:
1. Ensure `SANITY_API_READ_TOKEN` and `SANITY_PREVIEW_SECRET` are set.
2. Open:
   ```text
   https://your-domain.com/api/draft?secret=YOUR_SANITY_PREVIEW_SECRET&slug=article-slug
   ```
   Or click **Open Preview** inside Sanity Studio (`sanity.config.ts` `productionUrl`).
3. Click **الخروج من المعاينة** in the amber banner (or visit `/api/disable-draft`) to return to normal published view.

### Automatic Revalidation (No Manual Redeploy Needed)
Configure a Sanity Webhook in Sanity Manage → **API → Webhooks**:
- **URL:** `https://your-domain.com/api/revalidate?secret=YOUR_SANITY_REVALIDATE_SECRET`
- **Trigger on:** Create, Update, Delete
- **Filter:** `_type in ["article", "category", "author", "siteSettings"]`
- **HTTP Method:** `POST`
- **Projection:** `{ _type, slug }`

Publishing or editing an article in Sanity immediately refreshes the homepage, category pages, article page, and `sitemap.xml` without rebuilding or redeploying on Vercel.

---

## Security Notes

- Never commit `.env.local` or API tokens to GitHub.
- `author.email` is never projected in public GROQ queries.
- `newsletterSubscriber` documents are written strictly server-side via `/api/newsletter` and never queried publicly. For large subscriber lists or GDPR compliance, consider moving subscribers to a dedicated private Sanity dataset or transactional ESP (e.g., Resend / Brevo).
- `/api/draft` and `/api/revalidate` validate secrets using timing-safe comparison.

---

## GitHub & Vercel Deployment Guide

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "feat: initial Fintech Bdarija editorial platform with Sanity CMS"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### 2. Deploy to Vercel
1. Import the GitHub repository in [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Next.js** (automatically detected).
3. Add all environment variables from `.env.example` under **Project Settings → Environment Variables**, setting `NEXT_PUBLIC_SITE_URL` to your live `https://...` domain.
4. Deploy.
5. Add your live Vercel domain to **Sanity Manage → API → CORS origins** (with **Allow credentials** checked) and set up the Sanity **Webhook** pointing to `/api/revalidate`.

---

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```
