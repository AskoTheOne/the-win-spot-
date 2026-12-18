# How to Run This Project (TheWinSpot / EngageME)

This is a **Next.js 14** (`14.2.35`) TypeScript application backed by **Supabase**, with optional integrations for **LemonSqueezy** (subscriptions/webhooks) and **WhatsApp Meta Cloud API** (prize/OTP delivery).

---

## 1. Prerequisites

- **Node.js** (v20+ recommended) and **npm**
- Access to a **Supabase** project (URL, anon key, and service role key)

---

## 2. Install Dependencies

If `node_modules` is not already installed, run:

```bash
npm install
```

---

## 3. Configure Environment Variables

Create a `.env.local` file in the project root (`d:\EngageME\.env.local`).

### Core (Required)

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Payments — LemonSqueezy (Optional for local UI, required for billing/webhooks)

```env
LEMONSQUEEZY_API_KEY=your_lemonsqueezy_api_key
LEMONSQUEEZY_WEBHOOK_SECRET=your_lemonsqueezy_webhook_signing_secret
LEMONSQUEEZY_STORE_ID=your_store_id
NEXT_PUBLIC_LS_VARIANT_MONTHLY=variant_id
NEXT_PUBLIC_LS_VARIANT_6MONTH=variant_id
NEXT_PUBLIC_LS_VARIANT_YEARLY=variant_id
```

> **Note:** `src/app/api/webhooks/lemonsqueezy/route.ts` reads `LEMONSQUEEZY_WEBHOOK_SECRET`. If your `.env.local` has `LEMONSQUEEZY_SIGNING_SECRET`, add or rename it to `LEMONSQUEEZY_WEBHOOK_SECRET` when testing webhooks locally.

### WhatsApp Delivery (Optional for local testing)

```env
WHATSAPP_TOKEN=your_meta_whatsapp_token
WHATSAPP_PHONE_NUMBER_ID=your_whatsapp_phone_number_id
```

> If `WHATSAPP_TOKEN` or `WHATSAPP_PHONE_NUMBER_ID` is omitted, the API logs a warning and skips actual WhatsApp message delivery for local testing.

---

## 4. Database Setup (If Starting a Fresh Supabase Project)

- Reference schema: `ddl.md` (do **not** run directly against an already-populated database).
- Incremental SQL migrations and policy scripts are located in `supabase/migrations/` and `supabase/`.

---

## 5. Run the Application

### Development Mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Start

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

---

## 6. Available Scripts (`package.json`)

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `next dev` | Starts the local development server on port `3000` |
| `build` | `next build` | Builds the production application |
| `start` | `next start` | Runs the built production server |
| `lint` | `next lint` | Runs Next.js ESLint checks |
