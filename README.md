# Classic Maya Adventure Tours (`toursinsanignacio.com`) — Production Astro Website

High-converting, SEO-engineered static website built in **Astro** + **Vanilla CSS** (zero Wix bloat, zero COVID-19 pages, 100% authentic CMATours photography & logo).

## What's Built
- **100% Local Optimized CMATours Brand Assets (`public/images/`):** 39 authentic photos + compressed CMATours logo & BTB Gold Standard badge (zero external Wix hotlinks).
- **20+ SEO Pre-Rendered Pages + XML Sitemap:**
  - Conversion-engineered Homepage (`/`) with `"Prices start at $X"` + Book Direct vs. OTAs savings table + Ixtecoc family story + verified reviews
  - Filterable Inland Tours Hub (`/tours/`) + **8 Dedicated Flagship Tour SEO Pages** (`/tours/[slug]/`) with `TouristTrip`, `Offer`, `FAQPage`, and `BreadcrumbList` JSON-LD schema
  - **All-In-One 3-, 4- & 5-Day Mainland Packages** + **Interactive Mainland Trip Estimator** (`/packages/`)
  - **Private BZE Airport & Countrywide Transfers** + En-Route Belize Zoo / Cave Tubing stops (`/belize-airport-transfers/`)
  - **6 High-Intent US Traveler SEO Guides** (`/belize-travel-guides/`)
  - **6-Page Branded PDF Lead Magnet** (`public/downloads/San-Ignacio-Belize-Insider-Trip-Planner-CMATours.pdf`) + Landing Page (`/free-belize-trip-planner/`)
  - About & Authentic Gallery (`/about/`), Direct Contact & `#87 George Price Highway` Map (`/contact/`), Transparent Policies including exact ATM Cave 50% refund rule (`/terms/`)
- **Complete 301 Wix Redirect Map (`public/_redirects` & `render.yaml`):** Redirects all 41 legacy Wix URLs (including `/covid19updates` → `/belize-travel-guides/`).

---

## 2-Minute Owner Controls

### 1. Update Tour Starting Prices or Add Direct Card Payment Links
Open `src/data/tours.ts`:
- Edit `startingPriceUsd` and `priceTiers` for any tour.
- Paste a per-tour direct card checkout URL into `cardPaymentUrl: "https://..."` — or set one default card payment link in `src/data/site.ts` (`integrations.defaultCardPaymentUrl`).

### 2. Turn On Automatic Background Email Alerts (Optional, Free)
Open `src/data/site.ts`:
- Sign up free at [web3forms.com](https://web3forms.com/) using `bookings@toursinsanignacio.com` (or `cmatours.bz@gmail.com`).
- Paste your access key into `integrations.web3formsAccessKey`. Every booking drawer, contact quote, and PDF download will immediately email you in the background!

### 3. Activate `bookings@toursinsanignacio.com` for $0/Month
1. Add `toursinsanignacio.com` to a free **Cloudflare** account.
2. Go to **Email → Email Routing → Routing Rules**.
3. Create custom address `bookings@toursinsanignacio.com` → forward to `cmatours.bz@gmail.com`.

---

## Local Development & Deployment

```bash
npm install
npm run dev      # Preview locally on http://localhost:4321
npm run build    # Build static site into ./dist (includes sitemap-index.xml)
```

### Deploy Free on Render Static Sites or Cloudflare Pages
- **Render Static Sites:** Push this folder to GitHub → New Static Site → Render auto-reads `render.yaml` (includes caching headers + all 301 redirects). Point `@` A record to Render and `www` CNAME to your Render hostname.
- **Cloudflare Pages:** Push to GitHub → Connect to Cloudflare Pages → Build command `npm run build`, Output directory `dist` (Cloudflare automatically honors `public/_redirects`).
