# Auto Wäsche — Premium Car Wash Web Application

A production-ready full-stack web application for Auto Wäsche, a premium car wash business in Jeddah, Saudi Arabia.

**Tech Stack:** Next.js 15 · TypeScript · Tailwind CSS · Supabase · PostgreSQL

---

## Features

**Public Website**
- Luxury homepage with animated hero, stats, testimonials, FAQ
- Services page with pricing and booking CTAs
- Gallery with category filter and lightbox
- Multi-step booking form with business hours validation
- About and Contact pages

**Admin Dashboard**
- Login with Supabase Auth
- Bookings management (status updates, filters)
- Customer profiles and visit history
- Services CRUD with image upload
- Gallery management
- Reviews approval and featuring
- Analytics with revenue and booking charts
- Business settings (hours, contact info, logo)
- Profile and password management

---

## Setup

### 1. Clone and install

```bash
git clone <your-repo-url>
cd auto-wasche
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your **Project URL** and **Anon Key** from Settings → API
3. Copy your **Service Role Key** from Settings → API

### 3. Run the database schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Open `schema.sql` from this project
3. Paste the entire contents and click **Run**

### 4. Create storage buckets

In Supabase → **Storage**, create these public buckets: `gallery`, `services`, `settings`

Or run in SQL Editor:
```sql
INSERT INTO storage.buckets (id, name, public) VALUES ('gallery', 'gallery', TRUE);
INSERT INTO storage.buckets (id, name, public) VALUES ('services', 'services', TRUE);
INSERT INTO storage.buckets (id, name, public) VALUES ('settings', 'settings', TRUE);
```

### 5. Create your admin account

In Supabase → **Authentication → Users**, invite your email address.

### 6. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 7. Run locally

```bash
npm run dev
```

- Public site: http://localhost:3000
- Admin: http://localhost:3000/admin

---

## Deployment on Vercel

1. Push to GitHub and import project at [vercel.com](https://vercel.com)
2. Add all four environment variables in Vercel project settings
3. Deploy — Vercel auto-detects Next.js

In Supabase → **Authentication → URL Configuration**, add your Vercel domain to allowed redirect URLs.

---

## Project Structure

```
app/
  (public)/        # Home, Services, Gallery, Booking, About, Contact
  admin/           # Dashboard, Bookings, Customers, Services, Gallery, Reviews, Analytics, Settings, Profile
  auth/login/      # Admin login
components/
  ui/              # Button, Card, Input, Select, Dialog, Badge, Toast
  public/          # Hero, BookingForm, GalleryGrid, Testimonials, FAQ
  admin/           # Sidebar, Topbar, StatsCard, Charts
  layout/          # Header, Footer
lib/
  supabase/        # client.ts, server.ts, admin.ts
  validations/     # Zod schemas (booking, service, contact, settings)
  business-hours.ts
  constants.ts
  utils.ts
actions/           # Server Actions (bookings, services, gallery, reviews, settings, auth, contact)
types/database.ts  # TypeScript database types
middleware.ts      # Route protection
schema.sql         # Full production database schema
```

---

## Security

- Admin routes protected by Next.js middleware + server-side auth verification
- RLS enabled on all database tables
- Service role key used only in Server Actions (server-side)
- All inputs validated with Zod on both client and server
- No secrets exposed to the browser
