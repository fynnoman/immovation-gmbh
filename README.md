# Immovation GmbH (in Gründung) · Website

Facility-Services-Website (Hausmeisterservice, Gebäudereinigung, Hausverwaltung) für das Saarland.

## Stack
Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Motion

## Entwicklung
```bash
npm install
npm run dev     # http://localhost:3080
npm run build && npm start
```

## Konfiguration
- `NEXT_PUBLIC_SITE_URL`: Live-Domain für Canonicals, Sitemap, Schema (Standard: `https://immovation.app`).
- Inhalte, Leistungen, FAQs und Einsatzgebiet: `lib/site.ts`
- Strukturierte Daten (JSON-LD): `lib/schema.ts`

## SEO / GEO
- Pro Seite Title, Description, Canonical, Open Graph
- JSON-LD: LocalBusiness, WebSite, Service, FAQPage, BreadcrumbList, ContactPage, AboutPage
- `sitemap.xml`, `robots.txt` (inkl. KI-Crawler), `llms.txt`, Web-Manifest, generiertes OG-Bild

## Vor dem Livegang
- Impressum und Datenschutz: gelb markierte Platzhalter ausfüllen (Anschrift, Geschäftsführung, Register, USt-ID, Hosting)
- Eigene Fotos statt Unsplash
