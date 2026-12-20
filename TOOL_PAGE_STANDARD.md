# Doc Sansar Tool Page Standard

This is the shared product standard for every current and future tool in Doc Sansar. A tool must feel like part of Doc Sansar, not a disconnected microsite.

## 1. Task-first hierarchy
1. Keep the Doc Sansar brand and a compact, consistent navigation header.
2. Show a concise, descriptive H1 and the working tool immediately.
3. Put the primary task action (upload, input, convert, calculate, etc.) in the first viewport wherever practical.
4. Put explanations, benefits, step-by-step instructions, FAQs, privacy notes and related tools after the working interface.
5. Never hide the actual tool behind a long hero, marketing copy, tabs, or an unnecessary sign-up prompt.

## 2. Mobile-first responsive behavior
- Design the 320px viewport first. Add larger breakpoints progressively; do not shrink a desktop layout to fit a phone.
- Use a single-column content flow on narrow screens, comfortable spacing and no horizontal overflow.
- Make primary actions full-width on narrow screens and provide touch targets of at least 44 CSS pixels where practical.
- Keep controls, labels and error messages adjacent; preserve keyboard access and visible focus.
- Respect prefers-reduced-motion; avoid interaction that depends only on hover.
- Test portrait mobile, landscape mobile, tablet and desktop widths.

## 3. Consistent product language and trust
- Retain Doc Sansar's emerald/green identity, typography, icon style, navigation, footer and privacy language.
- Explain what happens to user input and files accurately. Do not promise that files never leave a device unless the implementation proves it.
- Use clear action labels, progress feedback, actionable validation errors and an obvious result/download state.
- Preserve the user's input on recoverable errors. Avoid deceptive urgency, dark patterns, hidden fees or forced consent.

## 4. Search and indexability
- Give every materially distinct tool a stable, descriptive, human-readable URL.
- Render unique title, meta description, canonical URL, H1, useful explanatory content and relevant structured data in initial HTML.
- Link tool pages using ordinary crawlable anchor links. Include indexable URLs in the XML sitemap and reference it from robots.txt.
- Make page content accurately describe the actual implementation, supported formats, limitations and output behavior.
- Do not mass-produce near-identical doorway pages or claim unsupported features. Separate pages should solve distinct user intents and provide distinct value.
- Ensure content remains available if client-side processing libraries fail to load.

## 5. Accessibility, quality and legal hygiene
- Use semantic headings, labels, buttons, link names, landmarks and live status announcements.
- Maintain readable contrast, scalable text, keyboard operation and focus visibility. Validate against the current WCAG version before making a compliance claim.
- Explain irreversible or lossy operations before the user runs them.
- Do not use manipulative consent patterns or misleading privacy/security claims.
- Keep dependencies current, load heavy libraries only when needed where feasible, and monitor Core Web Vitals.

## 6. Required review before release
- Verify the tool is usable at 320px and 375px widths without horizontal scrolling.
- Verify the primary action is visible immediately and usable with keyboard and touch.
- Verify the task works, including invalid input, large input, processing state and output state.
- Verify unique SEO metadata, canonical, structured data, internal links and sitemap entry.
- Verify Doc Sansar branding and shared layout consistency.
- Run automated tests and inspect a real browser rendering before merging.
