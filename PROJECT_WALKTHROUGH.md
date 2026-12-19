# TheWinSpot (EngageME) — Full Project Walkthrough

A complete step-by-step walkthrough of **TheWinSpot (EngageME)** from initial project foundation to its current state, covering architecture, database design, every built feature, user flows, recent fixes, and remaining next steps.

---

## 1. Project Overview

**TheWinSpot** is a multi-tenant **gamified marketing & lead-generation SaaS platform** built for local businesses (cafés, restaurants, barbershops, gyms, and retail stores).

### Core End-to-End Flow
```mermaid
flowchart LR
  A["Business creates campaign\n(Spin Wheel / Scratch Card)"] --> B["Generates QR Code\n& custom flyer"]
  B --> C["Customer scans QR\n(/play/[id])"]
  C --> D["Completes Social Gate\n(Instagram, Google Review, etc.)"]
  D --> E["Plays game &\nenters WhatsApp number"]
  E --> F["Receives unique\nWIN-XXXXXX prize code"]
  F --> G["Staff verifies & redeems\nat /redeem terminal"]
```

---

## 2. Tech Stack & Architecture

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `14.2.35` (App Router, Server Components, Server Actions) |
| **Language** | TypeScript `5`, React `18`, Zod `4` |
| **Styling & UI** | Tailwind CSS `3.4`, Radix UI primitives (shadcn/ui), Lucide icons, `sonner` toasts, `next-themes` (dark/light) |
| **Animations & Visuals** | Framer Motion, `react-canvas-confetti`, `react-qr-code`, `react-easy-crop`, Recharts |
| **Internationalization** | Custom `LanguageContext` supporting **English (EN)**, **French (FR)**, and **Arabic (AR / RTL)** with `Noto Kufi Arabic` |
| **Backend & Database** | Supabase (PostgreSQL, Auth, Row Level Security, Storage, SQL RPCs/Triggers) |
| **Payments** | LemonSqueezy (hosted checkout, webhooks, customer billing portal) + Manual Bank Transfer (CIH / Attijari) + WhatsApp Agent |
| **Messaging** | WhatsApp Meta Cloud API (`/api/whatsapp/send`) |

### Directory Structure

```text
src/
├── app/
│   ├── page.tsx                  # Public marketing landing page
│   ├── login/ & register/        # Auth pages + server actions
│   ├── choose-plan/ & checkout/  # Plan selection, LemonSqueezy & bank transfer checkout
│   ├── free-trial/, waitlist/, expired/, privacy/, terms/
│   ├── play/[id]/                # Public customer game experience
│   ├── redeem/                   # Staff prize redemption terminal
│   ├── dashboard/                # Authenticated merchant portal
│   ├── admin/                    # Super Admin management panel
│   ├── actions/                  # 17 Server Action modules
│   └── api/                      # REST endpoints (webhooks, billing portal, WhatsApp)
├── components/                   # Reusable UI, charts, admin tables, pricing, onboarding
├── context/                      # LanguageContext (EN / FR / AR)
├── hooks/                        # React data hooks (campaigns, leads, presets, metrics)
├── lib/                          # Supabase clients, plan config, admin guards, rate limiter, LemonSqueezy, translations
├── services/                     # Domain service classes (campaigns, leads, profiles, presets, flyers, storage)
├── types/                        # TypeScript domain models
└── utils/                        # Branding, chart, CSV export, date, and prize probability helpers
```

---

## 3. Step-by-Step Build Walkthrough (Beginning to Now)

### Phase 1: Project Foundation, Theming, i18n & SEO
1. **Next.js 14 App Router Bootstrap** (`package.json`, `tsconfig.json`, `tailwind.config.ts`, `next.config.mjs`):
   - Configured response compression, package import optimization (`lucide-react`, `recharts`, `framer-motion`, `date-fns`), and production security headers (`X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
2. **Global Layout & Providers** (`src/app/layout.tsx`, `src/context/LanguageContext.tsx`, `src/components/theme-provider.tsx`):
   - Loaded `Geist` / `Geist Mono` local fonts and `Noto Kufi Arabic` for Arabic typography.
   - Built a 3-language translation engine (`src/lib/translations.ts`, ~3,600 lines) with English, French, and Arabic support plus automatic RTL switching.
   - Added full SEO metadata, OpenGraph, Twitter cards, `robots.ts`, `sitemap.ts`, and `public/llms.txt`.
3. **Marketing Landing Page** (`src/app/page.tsx`):
   - Hero section with video player controls, value proposition, 3-step walkthrough, flyer/game showcases, pricing cards (`src/components/PricingCards.tsx`), testimonials, FAQ accordion, and CTA flows.

---

### Phase 2: Database Schema, Storage & Security Layer
Defined across `ddl.md` and `supabase/migrations/`:

1. **Core Tables**:
   - `public.profiles` — Extends `auth.users` with `business_name`, `role` (`user` | `super_admin`), `plan_type`, `subscription_status`, `current_period_end`, `campaign_limit`, `flyer_credits`, `onboarding_completed`, `payment_method`, `pending_plan`, `lemonsqueezy_customer_id`.
   - `public.brand_presets` — Reusable business identities (`name`, `logo_url`, `primary_color`, `secondary_color`, `accent_color`).
   - `public.campaigns` — Spin-to-win and scratch-card campaigns with `prizes` (JSONB), `branding_override` (JSONB), `social_requirements` (JSONB), `status`, `views_count`, `leads_count`.
   - `public.leads` — Captured customer leads with `phone`, `email`, `prize_won`, `game_played`, `game_result`, `redemption_code` (unique partial index), `is_redeemed`, `redeemed_at`, `redeemed_by`, `whatsapp_delivered`.
   - `public.plays` — Session-level play tracking for analytics and repeat-play prevention.
   - `public.flyer_requests` — Custom print/QR flyer design orders (`pending`, `working_on`, `completed`, `rejected`, `cancelled`) with `final_design_url`.
   - `public.trial_requests` — Free trial requests (both self-serve auto-approved first trials and repeat/public trial inquiries).
   - `public.bank_transfer_requests` — Manual bank transfer submissions (CIH / Attijari) with unique reference code and receipt URL.
   - `public.subscription_events` — Idempotency log for LemonSqueezy webhooks (`lemon_order_id`, `lemon_subscription_id`, `event_type`).
   - `public.rate_limits` — Database-backed sliding-window IP rate limiting.
2. **PostgreSQL Functions & Triggers**:
   - `increment_views(campaign_uuid)` — Safely increments views only for active campaigns.
   - `auto_increment_leads_count()` trigger — Automatically increments `campaigns.leads_count` on new leads.
   - `delete_campaign_cascade(p_campaign_id, p_user_id)` — Owner-verified cascading deletion of leads, plays, flyer requests, and campaign.
   - `check_rate_limit(...)` & `clear_rate_limit(...)` — Atomic row-locked (`FOR UPDATE`) rate limiting.
3. **Storage Buckets**:
   - `logos` (public read, authenticated upload, owner update/delete)
   - `designs` (public read, authenticated upload for admin-delivered flyers & receipts)

---

### Phase 3: Authentication, Middleware & Paywall Guard
1. **Session Middleware** (`src/middleware.ts`):
   - Refreshes Supabase SSR session cookies on every matched request without running DB queries on hot paths.
   - Redirects unauthenticated visitors away from `/dashboard`, `/admin`, `/redeem`, and `/choose-plan` to `/login`.
   - Redirects authenticated visitors away from `/login` and `/register` to `/dashboard`.
2. **Registration Flow** (`src/app/register/page.tsx`, `src/app/register/actions.ts`):
   - IP rate-limited (5 attempts / 15 min).
   - Creates auto-confirmed user via Supabase Admin API, creates initial `profiles` row (`plan_type: "none"`, `subscription_status: "inactive"`), signs the user in, and redirects to `/choose-plan`.
3. **Login & Logout Flow** (`src/app/login/page.tsx`, `src/app/login/actions.ts`):
   - IP rate-limited (5 attempts / 15 min), cleared on success.
   - Supports **Remember Me** (14-day cookie vs 24-hour default).
   - Checks `profiles.role`: `super_admin` bypasses subscription checks; regular users with inactive/expired plans are redirected to `/choose-plan`.
4. **Server-Side Paywall Guard** (`src/app/dashboard/layout.tsx`):
   - Runs before any `/dashboard/*` page renders.
   - Verifies authentication, active subscription status, and non-expired `current_period_end` (auto-pausing expired subscriptions).

---

### Phase 4: Subscription Plans, Free Trials & Payments
1. **Central Plan Configuration** (`src/lib/plan-config.ts`):

   | Plan | Price (MAD) | Duration | Campaign Limit | Flyer Credits | Key Features |
   | :--- | :---: | :---: | :---: | :---: | :--- |
   | **7-Day Free Trial** (`trial`) | 0 | 7 days | 1 | 0 | Spin Wheel, Social Gate, Custom Branding |
   | **Starter** (`starter_monthly` / `yearly`) | 249 / 2,490 | 30 / 365d | 5 | 1 | Spin Wheel, Social Gate, Custom Branding |
   | **Growth** (`growth_monthly` / `yearly`) | 349 / 3,490 | 30 / 365d | 20 | 4 | + Scratch Card, Advanced Analytics, Remove Branding, Priority Support |
   | **Business** (`business_monthly` / `yearly`) | 449 / 4,490 | 30 / 365d | Unlimited (9999) | 10 | + White Label, Dedicated Manager, Phone & WhatsApp Support |

2. **Free Trial Flow** (`src/app/choose-plan/`, `src/app/actions/trial-request.ts`, `src/app/free-trial/`):
   - First-time trial request from `/choose-plan` **auto-approves** a 7-day trial, activates the profile, logs an audit entry in `trial_requests`, and redirects to `/dashboard`.
   - Repeat requests are queued as `pending` for admin review.
   - Public `/free-trial` page allows non-registered prospects to submit business details for sales follow-up (`src/app/actions/public-trial-request.ts`).
3. **Multi-Method Checkout** (`src/app/checkout/CheckoutClient.tsx`):
   - **Card (LemonSqueezy)** — Builds hosted checkout URLs (`src/lib/lemonsqueezy.ts`) with custom `user_id` metadata.
   - **Bank Transfer (CIH Bank / Attijariwafa Bank)** — Generates a reference code, lets users upload transfer receipts, and creates a `bank_transfer_requests` record (`src/app/actions/bank-transfers.ts`).
   - **WhatsApp Agent** — Direct pre-filled WhatsApp contact link for assisted onboarding.
4. **Webhooks & Billing Portal**:
   - `src/app/api/webhooks/lemonsqueezy/route.ts` — Verifies HMAC signature (`LEMONSQUEEZY_WEBHOOK_SECRET`), enforces idempotency via `subscription_events`, activates/renews/cancels plans, and applies scheduled `pending_plan` upgrades on renewal.
   - `src/app/api/billing/portal/route.ts` — Fetches the customer's LemonSqueezy self-serve billing portal URL.
   - `src/app/actions/switch-plan.ts` — Schedules plan upgrades/downgrades.

---

### Phase 5: Merchant Dashboard (`/dashboard`)
1. **Overview & Onboarding** (`/dashboard`, `DashboardClient.tsx`, `OnboardingModal.tsx`):
   - KPI summary cards (total campaigns, views, leads, redemption rate), leads trend chart (`LeadsChart.tsx`), and first-time interactive onboarding modal (`complete-onboarding.ts`).
2. **Brand Identity Studio** (`/dashboard/branding`):
   - Create, edit, and delete reusable brand presets (`brand_presets` table) with custom color palettes and logo uploads using an interactive cropper (`image-cropper.tsx` + `cropImage.ts`).
3. **Campaign Builder & Editor** (`/dashboard/create`, `/dashboard/edit/[id]`):
   - Choose game type (**Spin to Win** or **Scratch Card**, plan-gated).
   - Configure weighted prizes (`PrizeManager.tsx` + `prize.utils.ts`) with win/loss probabilities.
   - Apply saved brand presets or custom branding overrides + background images.
   - Configure **Social Gate** requirements (Instagram, Facebook, TikTok, Google Maps review, YouTube, website).
   - Generates live shareable URLs and downloadable **QR codes**.
4. **Campaign Management & Per-Campaign Analytics** (`/dashboard/campaigns`, `/dashboard/campaigns/[id]`):
   - Search, filter, pause/activate, edit, preview, QR modal, and cascading delete.
   - Deep-dive campaign stats (`get-campaign-analytics.ts`) and lead breakdown.
5. **Leads CRM** (`/dashboard/leads`):
   - Filterable table of captured customer leads with prize, code, and redemption status + one-click **CSV export** (`csv.utils.ts`).
6. **Global Analytics** (`/dashboard/analytics`):
   - Plan-gated advanced analytics (`get-analytics.ts`, `AnalyticsCharts.tsx`) with conversion funnels, prize distributions, and time-series charts.
7. **Custom Flyer Design Requests** (`/dashboard/requests`):
   - Merchants spend `flyer_credits` to request custom print-ready QR flyers (`user-flyer-requests.ts`), track status (`pending` → `working_on` → `completed`), and download the finished design.
8. **Account & Subscription Settings** (`/dashboard/settings`):
   - Update business name (`settings.ts`), change password (`change-password.ts`), view active plan/limits/expiration, switch plans, or open LemonSqueezy billing portal / WhatsApp support.

---

### Phase 6: Public Customer Game Experience (`/play/[id]`)
Built inside `src/app/play/[id]/`:
- **`page.tsx`** — Server-loads active campaign, brand preset, and owner plan (hiding "Powered by TheWinSpot" branding on Growth/Business/Super Admin plans).
- **`GameEngine.tsx`** — Orchestrates the player flow:
  1. Increments campaign view count.
  2. Checks prior plays (`play-tracking.ts`) to prevent duplicate plays per session.
  3. **`SocialGate.tsx` / `SocialTasksModal.tsx` / `SocialVerificationButton.tsx`** — Guides customers through configured social actions before unlocking the game.
  4. **`SpinWheel.tsx` or `ScratchCard.tsx`** — Interactive canvas/animated game mechanics with weighted server/client prize resolution.
  5. **`RequirementsModal.tsx`** — Captures customer WhatsApp phone number (and optional email) before issuing the prize.
  6. **`submit-lead.ts`** — Server action that validates input, generates a unique `WIN-XXXXXX` redemption code, saves the lead to `public.leads`, and triggers WhatsApp delivery if configured (`/api/whatsapp/send`).
  7. **`WinModal.tsx` / `LossModal.tsx`** — Confetti celebration with prize code display, or friendly retry/loss feedback.

---

### Phase 7: Staff Prize Redemption Terminal (`/redeem`)
Built in `src/app/redeem/page.tsx` and `src/app/actions/redemption.ts`:
- Authenticated staff/merchant enters a customer's `WIN-XXXXXX` code.
- **Security & Race-Condition Protection**:
  - IP rate-limited (10 attempts / min) to prevent brute-forcing codes.
  - Tenant-isolated: verifies the code belongs to one of the logged-in merchant's campaigns.
  - Atomic `UPDATE ... WHERE id = $1 AND is_redeemed = false` prevents double redemption under concurrent requests.
  - Records `redeemed_at` and `redeemed_by` (staff user ID).
- Displays a live **Recent Redemptions** history table.

---

### Phase 8: Super Admin Panel (`/admin`)
Guarded by `src/lib/admin.ts` (`ADMIN_ROLES = ["super_admin"]`) and `src/app/admin/layout.tsx` (with live pending badge counts in the top navbar):
1. **Active Users Management** (`/admin`, `UsersTable.tsx`, `admin-users.ts`, `admin-subscription.ts`):
   - View all non-admin users, campaign counts, plan status, and expiration dates.
   - Toggle user status (`active` ↔ `paused`, auto-pausing active campaigns).
   - Renew or change user subscription plans (`RenewSubscriptionModal.tsx`).
   - Force-reset user passwords and completely delete users.
2. **Manual User Onboarding** (`/admin/onboarding`):
   - Create a new merchant account with an assigned plan and auto-generated credentials (`onboarding/actions.ts`).
3. **Trial Requests Queue** (`/admin/trial-requests`, `TrialRequestsTable.tsx`, `admin-trial-requests.ts`):
   - Review pending/public/auto-approved trial requests, approve/reject, and add admin notes.
4. **Flyer Design Requests Queue** (`/admin/design-requests`, `admin-flyer-requests.ts`):
   - Manage incoming merchant flyer requests, update status (`pending` → `working_on` → `completed` / `rejected`), and upload finished design files to Supabase `designs` storage.
5. **Bank Transfers Verification** (`/admin/bank-transfers`, `BankTransfersTable.tsx`, `bank-transfers.ts`):
   - Inspect uploaded CIH/Attijari receipts and approve (auto-activating the user's plan) or reject transfers.

---

### Phase 9: Recent Setup, Debugging & Stabilization (Current State)
What was recently completed in this workspace to get the project running end-to-end on the new Supabase instance:
1. **Local Run & Documentation**:
   - Verified local Next.js 14 dev server on `http://localhost:3000` and created [HOW_TO_RUN.md](file:///d:/EngageME/HOW_TO_RUN.md).
2. **Supabase Migration & Key Configuration**:
   - Connected `.env.local` to the new Supabase project (`zlfpphjlpttfjhvdkadu.supabase.co`) and replaced the placeholder `SUPABASE_SERVICE_ROLE_KEY` with a valid secret key (`sb_secret_...`).
3. **Database Permissions, RLS & Schema Fixes**:
   - Resolved `42501 permission denied` errors by granting schema/table/sequence privileges to `service_role`, `authenticated`, and `anon`.
   - Added missing `SELECT`/`UPDATE` RLS policies on `public.profiles`.
   - Added missing columns on `public.profiles` (`onboarding_completed`, `payment_method`, `pending_plan`, `lemonsqueezy_customer_id`) and `public.leads` (`redeemed_by`).
   - Created missing tables (`trial_requests`, `bank_transfer_requests`, `subscription_events`).
   - Cleared test rate-limit entries so trial activation and redemption work smoothly.
4. **Code & Account Fixes**:
   - Fixed [src/app/register/actions.ts](file:///d:/EngageME/src/app/register/actions.ts#L91-L95) so failed profile creation rolls back the orphan auth user and surfaces the real error instead of failing silently.
   - Configured and verified the `super_admin` account (`admin@example.com`) and test merchant account (`medasko22@gmail.com`).
5. **Workspace & Git Hygiene**:
   - Copied the full runnable project to the Desktop (`C:\Users\h\OneDrive\Bureau\EngageME`).
   - Updated [.gitignore](file:///d:/EngageME/.gitignore) to exclude `.env`, `.env*.local`, and `users.md`, untracked `.env.local` from Git, and pushed commit `938fa8f` to `https://github.com/AskoTheOne/the-win-spot-.git`.

---

## 4. Complete Route Map

| Access Level | Route | Purpose |
| :--- | :--- | :--- |
| **Public** | `/` | Marketing landing page |
| **Public** | `/login`, `/register` | Merchant authentication |
| **Public** | `/free-trial`, `/waitlist` | Public trial inquiry & waitlist |
| **Public** | `/play/[id]` | Customer game experience (QR destination) |
| **Public** | `/privacy`, `/terms`, `/expired` | Legal & expired subscription pages |
| **Auth** | `/choose-plan`, `/checkout` | Plan selection, free trial activation, card/bank checkout |
| **Auth** | `/redeem` | Staff prize code verification & redemption terminal |
| **Merchant** | `/dashboard` | KPI overview & onboarding |
| **Merchant** | `/dashboard/campaigns`, `/campaigns/[id]` | Campaign list & per-campaign analytics |
| **Merchant** | `/dashboard/create`, `/edit/[id]` | Campaign builder & editor |
| **Merchant** | `/dashboard/branding` | Brand presets & logo cropper |
| **Merchant** | `/dashboard/leads` | Lead database & CSV export |
| **Merchant** | `/dashboard/analytics` | Global advanced analytics |
| **Merchant** | `/dashboard/requests` | Custom flyer design requests |
| **Merchant** | `/dashboard/settings` | Business profile, password, and billing settings |
| **Super Admin** | `/admin` | User management & subscription overrides |
| **Super Admin** | `/admin/onboarding` | Manual merchant creation |
| **Super Admin** | `/admin/trial-requests` | Trial request approval queue |
| **Super Admin** | `/admin/design-requests` | Flyer design fulfillment queue |
| **Super Admin** | `/admin/bank-transfers` | Bank transfer receipt approval queue |
| **API** | `/api/webhooks/lemonsqueezy` | LemonSqueezy subscription webhook handler |
| **API** | `/api/billing/portal` | LemonSqueezy customer portal redirect |
| **API** | `/api/whatsapp/send` | WhatsApp Meta Cloud API prize/OTP sender |

---

## 5. Known Remaining Items / Next Steps

1. **Restore Media Assets (Old Supabase Storage)**:
   - Videos (`Hero_2.webm`, `Steps.mp4`), 16 campaign background images, 6 landing flyer images, 3 avatars, light/dark logos, and `scratch-cover.png` currently point to the old/offline Supabase project (`pechehisgrjqohnsegod.supabase.co`). Re-upload them to `zlfpphjlpttfjhvdkadu.supabase.co` (or place them in `public/`) and update the URLs + `next.config.mjs`.
2. **Align LemonSqueezy Webhook Env Var**:
   - `src/app/api/webhooks/lemonsqueezy/route.ts` reads `LEMONSQUEEZY_WEBHOOK_SECRET`, whereas `.env.local` defines `LEMONSQUEEZY_SIGNING_SECRET`. Add `LEMONSQUEEZY_WEBHOOK_SECRET` before testing live webhooks.
3. **Git History Secret Hygiene (Before Making Repo Public)**:
   - Older commits (`2b80fe8`) included `.env.local`. Rotate any real keys that were in that commit or scrub `.env.local` from git history before changing the GitHub repo visibility to public.
4. **Re-enable Build Checks (`next.config.mjs`)**:
   - `eslint.ignoreDuringBuilds` and `typescript.ignoreBuildErrors` are currently `true` (marked as post-launch tech debt). Re-enable both before production deployment.
