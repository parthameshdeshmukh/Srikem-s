# Srikem Laboratories Pvt. Ltd. — Official Website Redesign

Modern corporate website for **Srikem Laboratories Pvt. Ltd.** (`https://srikem.com/`), rebuilt from a legacy WordPress setup into a fast, SEO-focused **Next.js** web application.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Static Site Generation)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Motion:** Framer Motion (with `reducedMotion="user"` support)
- **Maps:** `d3-geo`, `topojson-client`, `world-atlas` (Natural Earth vector map)
- **Icons:** Lucide React
- **Fonts:** `Plus Jakarta Sans`, `Instrument Serif`, `Inter` (via `next/font/google`)

## Repository Structure

```text
.
├── srikem-web/                 # Main Next.js application
│   ├── public/
│   │   ├── images/             # Transparent PNG logos & editorial imagery
│   │   └── robots.txt          # Search engine crawl rules
│   ├── src/
│   │   ├── app/                # App Router pages & sitemap.xml route handler
│   │   ├── components/         # Navbar, Footer, Map, Catalog, Learn widgets
│   │   └── data/               # Typed company, product & knowledge data layer
│   └── next.config.ts          # Image formats & legacy /new/* 301 redirect
├── Ui/                         # Early UI design reference files
├── .gitignore
└── README.md
```

> **Note:** Legacy WordPress files such as `eps-301-redirects/` are kept locally for SEO migration reference and excluded via `.gitignore`.

## Key Pages & Routes

| Route | Description |
| :--- | :--- |
| `/` | Homepage with parallax hero, therapeutic explorer, 4-stage molecule-to-supply process, capabilities showcase, pharmacopoeia guide, featured APIs, interactive world map, and FAQ |
| `/about` | Company heritage since 1994, leadership, operating principles, and Mumbai / Taloja locations |
| `/products` | Searchable API catalogue with category & pharmacopoeia grade filters, Master-Detail **Explorer** view, and Monograph **Cards** view |
| `/products/[slug]` | 23 statically generated SEO product pages with pharmacopoeia explanations and `Product` JSON-LD schema |
| `/manufacturing` | MIDC Taloja facility, 4-stage operational workflow, DSIR-approved R&D, and cGMP / ICH Q7 compliance |
| `/learn` | Plain-English Knowledge Hub covering API fundamentals, BP/EP/IP/USP/JP/INH standards, glossary, and FAQs |
| `/careers` | Departments, hiring flow, and direct resume submission (`info@srikem.com`) |
| `/contact` | Head Office, Registered Office, MIDC Taloja Plant (with Google Maps links) and topic-routing enquiry form |
| `/sitemap.xml` | Static XML sitemap covering all core & product pages |

## Getting Started Locally

```powershell
cd srikem-web
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000` in your browser.

> On Windows PowerShell with restricted script execution policy, use `npm.cmd` instead of `npm`.

## Production Build

```powershell
cd srikem-web
npm.cmd run build
npm.cmd run start
```

All **34 routes** pre-render statically (`○` / `●`) with zero external map tile or runtime CMS dependencies.

## SEO & Migration Checklist

- [x] `Organization` & `Product` JSON-LD structured data
- [x] Dynamic metadata per route & static `/sitemap.xml` + `/robots.txt`
- [x] Permanent redirect carried over from WordPress `.htaccess`: `/new/* → /*`
- [ ] Cross-check and port remaining manual rules from local `eps-301-redirects/` into `next.config.ts`
- [ ] Verify exact Rank Math titles/meta descriptions and Google Analytics (`G-XXXXXXX`) ID before launch
- [ ] Confirm MX records (`nslookup -type=mx srikem.com`) before cancelling legacy cPanel hosting

## Future Roadmap (Phase 2)

- Headless CMS integration for **Products** and **Careers** (data layer already isolated under `srikem-web/src/data/`)
- AI-assisted recruitment workflow on `/careers`

## Contact Reference

- **General & Careers:** `info@srikem.com`
- **Sales Enquiries:** `sales@srikem.com`
- **Phone:** `+91-9082414536` / `+91-9324393727`
