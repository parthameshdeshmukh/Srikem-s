# Srikem Laboratories (`srikem.com`) — Next.js Deployment & Launch Documentation

This guide documents everything required to take your Next.js site (`srikem-web.vercel.app`) from staging prototype to live production on **`https://srikem.com`**, without breaking company email or losing Google search rankings.

---

## 1. Complete Deployment Cost Breakdown

| Component | Purpose | Monthly / Annual Cost | Notes |
| :--- | :--- | :--- | :--- |
| **Hosting (Option A): Vercel Pro** *(Recommended)* | Commercial production hosting, global CDN, SSL, `next/image`, serverless API routes | **`$20 / month`** (1 dev seat) | Vercel's `$0` Hobby plan is **non-commercial only**. Pro includes **1 TB bandwidth** and a **`$20` usage credit**; viewer seats for managers are free. |
| **Hosting (Option B): Cloudflare Workers/Pages** | Commercial-allowed alternative via `@opennextjs/cloudflare` | **`$0 / month`** *(or `$5 / mo` Paid)* | Free tier allows commercial use, unlimited static bandwidth, and **100k Worker requests/day** (`10 ms` CPU). Paid (`$5/mo`) gives `10M` requests/mo and `30s` CPU. |
| **Domain (`srikem.com`)** | Custom domain registration | **Already paid** (~\$10–\$20/yr renewal) | Managed at your current domain registrar. |
| **SSL Certificate (`https://`)** | HTTPS encryption & padlock | **`$0` (Free)** | Provisioned and renewed automatically by Vercel or Cloudflare. |
| **Form Email Delivery (Resend)** | Sends `/contact` & `/careers` submissions to `sales@srikem.com` / `info@srikem.com` | **`$0 / month`** | Free tier includes **3,000 emails/month** (**100/day** cap) and domain verification. |
| **Company Email Inboxes** | Receiving mail at `@srikem.com` | **Already paid** | Keep existing email hosting active (see **Section 5: Email Protection**). |
| **Analytics & Source Code** | GA4 visitor tracking + private GitHub repo | **`$0 / month`** | GA4 is already integrated; GitHub private repos are free. |

> [!IMPORTANT]
> **Account Ownership:** Always deploy using a **company-owned GitHub organization** and **company-owned Vercel / Cloudflare billing account**—never a personal account—so Srikem Laboratories retains full access and billing control.

---

## 2. Pre-Launch Fixes Checklist (From Live Chrome DevTools Audit)

Resolve these items in your Next.js repo before switching `srikem.com` live:

### High-Priority UI & UX Fixes
- [ ] **Fix Floating `Enquire Now` Overlap:** Remove the floating `Enquire Now` button (since the sticky top navbar already has `Enquire Now`), or only render it after scrolling past the hero and hide it on `/products/[slug]` where the `Commercial Enquiry` sidebar sits. Ensure `aria-label` includes `"Enquire Now"` to satisfy WCAG 2.5.3.
- [ ] **Fix Scroll-Reveal Hidden Sections & `0` Counters:** Ensure below-the-fold sections (`Heritage & Promise`, `Integrated Capabilities`, `Global Presence`, `FAQ`) stay readable without stuck `opacity: 0` states, and initialize `AnimatedCounter` with real values (`40+`, `24`) in the DOM instead of `0`.
- [ ] **Fix Duplicate Hero Image & Copy in `Integrated Capabilities`:** Replace the repeated `hero-lab.jpg` inside the right-hand card with `manufacturing-taloja.jpg` or `rd-facility.jpg`, strengthen the dark overlay gradient behind white text, and give that card unique copy.
- [ ] **Balance Therapeutic Segment Grid:** Currently 7 items in a 2-column grid leaves `Specialty API` orphaned with empty space. Span the 7th card (`md:col-span-2`), group into 6 or 8 items, or switch to a balanced grid.

### Technical, SEO & Polish Fixes
- [ ] **Add Favicon (`app/icon.png` or `app/favicon.ico`):** Fixes the `404` console error on every page load and brings Lighthouse Best Practices from `96` to `100`.
- [ ] **Fix Footer Typo & Missing LinkedIn:** Remove the extra period in `© 2026 Srikem Laboratories Pvt. Ltd..` → `Ltd.` and restore Srikem's LinkedIn link (`https://www.linkedin.com/company/srikem-laboratories-pvt-ltd/`).
- [ ] **Fix `/products` Subheading Copy:** Update *"Click any row to quick-preview specs"* to *"Click any product to view full specifications"*.
- [ ] **Add Form Attributes:** Add `id` and `name` to the `/products` search input; add `autocomplete` (`name`, `organization`, `email`, `tel`) to the 4 inputs on `/contact`.
- [ ] **Fix Screen-Reader Heading Spacing:** Add `{" "}` before `<span className="block">` inside multi-line `<h1>`/`<h2>` headings so screen readers do not merge words (`"PrecisionActive"`).
- [ ] **Verify Brochure PDF:** Confirm `/public/downloads/srikem-api-product-list.pdf` exists and is compressed (~1–3 MB).

---

## 3. `next.config` Setup (Image Caching + Legacy WordPress 301 Redirects)

Update `next.config.ts` (or `next.config.mjs`) to:
1. Increase `images.minimumCacheTTL` so `_next/image` doesn't send `max-age=0, must-revalidate` on every revisit.
2. Add **301 permanent redirects** (`permanent: true`) from old WordPress URLs so existing Google search results never hit `404`.

```ts
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    minimumCacheTTL: 2678400, // 31 days (adjust as needed)
  },
  async redirects() {
    return [
      {
        source: '/cyclizine-hcl-bp-ep',
        destination: '/products/cyclizine-hcl',
        permanent: true,
      },
      {
        source: '/monobenzone-new-usp',
        destination: '/products/monobenzone',
        permanent: true,
      },
      {
        source: '/future',
        destination: '/manufacturing',
        permanent: true,
      },
      // Add redirects for all remaining indexed WordPress product & info URLs
      // Check Google Search Console or sitemap of srikem.com for the complete URL list
    ];
  },
};

export default nextConfig;
```

> [!NOTE]
> `async redirects()` works on **Vercel** and **Cloudflare Workers (`@opennextjs/cloudflare`)**, but does **not** execute if you use `output: 'export'` (static-only export).

---

## 4. Wiring `/contact` & `/careers` Forms with Resend

Next.js does not include a built-in mail server like WordPress/cPanel. Connect your inquiry and career forms using **Resend**:

### Step 1: Install SDK & Configure API Key
```bash
npm install resend
```
Add your API key from [Resend API Keys](https://resend.com/api-keys) to `.env.local` (for local testing) and in your **Vercel / Cloudflare Project Environment Variables** (never commit `.env.local` to Git):
```env
RESEND_API_KEY=re_your_api_key_here
```

### Step 2: Verify `srikem.com` in Resend
Before sending real emails to `sales@srikem.com` or `info@srikem.com`, add `srikem.com` inside the [Resend Domains Dashboard](https://resend.com/docs/dashboard/domains/introduction) and add the DKIM/SPF DNS records it provides so inquiries never land in Spam.

### Step 3: Route Handler Example (`app/api/contact/route.ts`)
```ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, organization, email, phone, message } = await request.json();

    // Basic server-side validation
    if (!name || !email || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { data, error } = await resend.emails.send({
      from: 'Srikem Website <noreply@srikem.com>', // must use your verified Resend domain
      to: ['sales@srikem.com'],
      replyTo: email,
      subject: `Website Enquiry from ${name}${organization ? ` (${organization})` : ''}`,
      text: `Name: ${name}\nOrganization: ${organization || '-'}\nEmail: ${email}\nPhone: ${phone || '-'}\n\nMessage:\n${message}`,
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json({ success: true, id: data?.id });
  } catch {
    return Response.json({ error: 'Failed to send enquiry' }, { status: 500 });
  }
}
```

---

## 5. Deployment Tracks (Choose Vercel Pro OR Cloudflare Workers)

### Track A: Deploy on Vercel Pro (`$20/month`, Easiest)
1. Push your Next.js repo to your company's GitHub account.
2. Upgrade the company Vercel team/account to **Pro**.
3. Import the GitHub repository in Vercel and add `RESEND_API_KEY` under **Project Settings → Environment Variables**.
4. Go to **Project Settings → Domains**, add **`srikem.com`** and **`www.srikem.com`**, and configure `www.srikem.com` (or `srikem.com`) to redirect to your chosen primary domain.
5. Update DNS at your domain registrar using the values Vercel displays (standard values):
   * **Apex (`@` / `srikem.com`):** Type `A` → Value `76.76.21.21`
   * **Subdomain (`www`):** Type `CNAME` → Value `cname.vercel-dns.com`

### Track B: Deploy on Cloudflare Workers (`$0/month` Free Tier via OpenNext)
1. Install OpenNext & Wrangler (`v3.99.0+`):
   ```bash
   npm install @opennextjs/cloudflare@latest
   npm install --save-dev wrangler@latest
   ```
2. Create `wrangler.jsonc` in your project root:
   ```json
   {
     "$schema": "node_modules/wrangler/config-schema.json",
     "main": ".open-next/worker.js",
     "name": "srikem-web",
     "compatibility_date": "2024-12-30",
     "compatibility_flags": [
       "nodejs_compat",
       "global_fetch_strictly_public"
     ]
   }
   ```
3. Add scripts to `package.json` and add `.open-next` to `.gitignore`:
   ```json
   "scripts": {
     "preview": "opennextjs-cloudflare && wrangler dev",
     "deploy": "opennextjs-cloudflare && wrangler deploy"
   }
   ```
   *(Ensure no route sets `export const runtime = "edge"`.)*
4. Test locally with `npm run preview`, set `RESEND_API_KEY` as a Worker secret (`npx wrangler secret put RESEND_API_KEY`), deploy with `npm run deploy`, and attach `srikem.com` under Cloudflare Custom Domains.

---

## 6. Critical Safety Rules: Email Protection & Rollback

> [!CAUTION]
> **DO NOT cancel the old WordPress hosting account until you verify where company emails live!**
> On shared cPanel/Endurance hosting, company email inboxes (`sales@srikem.com`, `info@srikem.com`) often run on the **same server** as WordPress. Cancelling that plan can delete all company email!

### Safe DNS Cutover Checklist
1. **Screenshot/export ALL existing DNS records** from your domain registrar before editing anything.
2. **Never delete or modify `MX`, `SPF`, `DKIM`, or `DMARC` records** when pointing web traffic to Vercel/Cloudflare. Only update the root `A` record (`@`) and `www` `CNAME` record.
3. **Prevent staging URL indexing:** Add a header or `robots` rule so `srikem-web.vercel.app` is `noindex` while `https://srikem.com` stays indexable.
4. **Keep old WordPress hosting untouched for 14–30 days** after cutover:
   * **Instant Rollback Plan:** If anything breaks after launch, simply revert the `A` (`@`) and `CNAME` (`www`) DNS records back to the old server IP from your screenshot—the old WordPress site comes right back online.

---

## 7. Post-Launch Verification Checklist
- [ ] `https://srikem.com` and `https://www.srikem.com` load with valid HTTPS padlock and clean canonical redirect.
- [ ] Sending a test inquiry on `/contact` arrives in `sales@srikem.com` (check Inbox, not Spam).
- [ ] Sending a test application/message on `/careers` arrives in `info@srikem.com`.
- [ ] All old `srikem.com` URLs indexed in Google redirect cleanly via 301 without `404`s.
- [ ] Download `/downloads/srikem-api-product-list.pdf` succeeds.
- [ ] Re-verify email sending/receiving on `sales@srikem.com` and `info@srikem.com` from outside networks.
- [ ] Submit updated `https://srikem.com/sitemap.xml` inside Google Search Console.
