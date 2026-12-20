# PDFKit — Doc Sansar PDF Tools

PDFKit is Doc Sansar's browser-first PDF workspace. Every supported tool has its own crawlable static page and canonical URL, while all tools share the same browser-side processing engine and Doc Sansar design system.

## Independently indexable tools
- [Merge PDF](merge-pdf/) · [Split PDF](split-pdf/) · [Organize PDF](organize-pdf/)
- [Image to PDF](image-to-pdf/) · [PDF to Images](pdf-to-images/) · [Compress PDF](compress-pdf/)

## Product and responsive design
- Every tool page puts its working interface immediately after a compact heading; explanatory copy, instructions, FAQs and related tools follow the workspace.
- The shared design system is mobile-first: single-column tool discovery on small screens, progressive two/three-column layouts at larger widths, large touch targets, visible focus, and reduced-motion support.
- Preserve Doc Sansar branding, navigation, privacy disclosures and shared interaction patterns across every tool. New tools must follow TOOL_PAGE_STANDARD.md rather than inventing isolated layouts.

## SEO architecture
- Each tool is a static HTML document at a stable, human-readable URL.
- Each page has a unique title, meta description, canonical URL, Open Graph and Twitter metadata, descriptive H1, visible instructions, limitations and FAQs.
- WebApplication and BreadcrumbList JSON-LD describe each tool and its relationship to Doc Sansar.
- The homepage and tool pages link to other tools with crawlable anchor links.
- `sitemap.xml` lists the homepage and all tool pages; `robots.txt` references it. Because the app is deployed under `/pdfkit/`, the main Doc Sansar domain's root `/robots.txt` must also reference `https://www.docsansar.com/pdfkit/sitemap.xml`.
- `seo/tools.json` is the metadata/content source of truth. `scripts/verify-seo-pages.js` and `tests/seo-contract.test.js` guard consistency.

## Run locally
Serve the repository root with any static HTTP server. Open `index.html`; each tool is available at its own directory URL. The app uses Bootstrap 5.3, Font Awesome, pdf-lib 1.17.1 and PDF.js 3.11.174 from public CDNs.

## Privacy and limitations
Supported document operations run in the browser. Document contents are not uploaded to a PDFKit application server and are not stored in localStorage. CDN requests load front-end libraries and stylesheets. Do not use a shared or untrusted device for confidential documents.

- Compression rasterizes pages into JPEG-backed PDF pages. Text becomes non-selectable; links, forms, accessibility structure, vector quality and metadata may be lost. A smaller output is not guaranteed.
- PDF-to-image downloads each PNG separately; browser settings may ask permission for multiple downloads.
- Image-to-PDF supports JPG/JPEG and PNG.
- Organizer and PDF-to-image enforce a 100-page limit; compression enforces a 60-page limit.
- PDF-to-Word, OCR, Office conversions, digital signatures, password removal, cloud storage and accounts are not included.

## Validation
`node --check assets/js/app.js`, `node tests/runtime-contract.test.js`, `node tests/seo-contract.test.js`, and `node scripts/verify-seo-pages.js`.
