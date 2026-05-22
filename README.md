# ⚡ Ventora Home Services — Admin App

> **Modern Upgrades. Done Right.** | Veteran Owned & Operated

A mobile-first field service management app for Ventora Home Services. Built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

---

## Features

| Module | What it does |
|--------|-------------|
| **Dashboard** | Live stats, quick actions, recent leads/jobs/invoices |
| **Leads** | Intake form, urgency tracking, convert to customer |
| **Customers** | CRM with tags, notes, job history |
| **Estimates** | Line-item builder, approval tracking, convert to job |
| **Jobs** | Scheduling, status pipeline, materials checklist, before/after photos |
| **Invoices** | Payment tracking, mark paid, terms & signature |
| **Reviews** | Post-job review request flow with copy link |
| **Settings** | Company info, rates, default terms, review link |

---

## Quick Start (Mock Data — No Supabase Needed)

The app works fully out of the box with mock data. No database setup required to start.

```bash
# 1. Clone or unzip the project
cd ventora-home-services

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

That's it. The app will use built-in mock data.

---

## Connect to Supabase (Production)

### Step 1 — Create a Supabase project
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project (choose US East region for best performance in Texas)
3. Copy your **Project URL** and **anon public key** from Settings → API

### Step 2 — Run the database schema
1. In your Supabase project, go to **SQL Editor**
2. Open and run the file `supabase-schema.sql` from this project
3. This creates all tables, RLS policies, and default settings

### Step 3 — Set environment variables
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 4 — Enable Supabase Auth
1. In Supabase → Authentication → Providers, enable **Email**
2. Create your admin user: Authentication → Users → Add User
3. Use that email/password to log into the app

### Step 5 — Restart the dev server
```bash
npm run dev
```

The app will automatically detect Supabase is configured and use the real database instead of mock data.

---

## Project Structure

```
src/
├── app/
│   ├── dashboard/page.tsx    # Main dashboard
│   ├── leads/page.tsx        # Lead intake & management
│   ├── customers/page.tsx    # Customer CRM
│   ├── estimates/page.tsx    # Estimate builder
│   ├── jobs/page.tsx         # Job scheduling & tracking
│   ├── invoices/page.tsx     # Invoice & payment tracking
│   ├── reviews/page.tsx      # Review follow-up
│   └── settings/page.tsx     # App settings
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx     # Main shell wrapper
│   │   └── Sidebar.tsx       # Navigation sidebar + mobile header
│   └── ui/
│       └── index.tsx         # Button, Card, Badge, Input, Modal, etc.
├── lib/
│   ├── mock-data.ts          # Development mock data
│   ├── supabase.ts           # Supabase client
│   └── utils.ts              # Formatters, cn(), status helpers
└── types/
    └── index.ts              # TypeScript interfaces for all models
```

---

## Customization

### Change company info
Edit `src/lib/mock-data.ts` → `mockSettings` object, or update via the Settings page once connected to Supabase.

### Add a new service type
1. Add to the `ServiceCategory` union type in `src/types/index.ts`
2. Add label in `SERVICE_LABELS` in `src/lib/utils.ts`

### Change brand colors
Edit `tailwind.config.js` → `theme.extend.colors.brand` and update the hex values in `src/app/globals.css`.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Icons**: Lucide React

---

## Deployment

### Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Add your environment variables in Vercel's project settings under **Environment Variables**.

### Build for production

```bash
npm run build
npm start
```

---

## Next Steps (Roadmap)

- [ ] PDF export for estimates and invoices (via `@react-pdf/renderer`)
- [ ] SMS/text message integration for review requests (Twilio)
- [ ] Calendar view for job scheduling
- [ ] Customer portal (public estimate approval page)
- [ ] Photo upload to Supabase Storage
- [ ] Push notifications for new leads

---

**⭐ Ventora Home Services — Veteran Owned & Operated**
