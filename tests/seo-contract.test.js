'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const tools = require('../seo/tools.json');
const root = path.resolve(__dirname, '..');

assert.equal(tools.length, 6, 'All supported tools must be represented.');
const slugs = new Set();

for (const tool of tools) {
  assert.ok(tool.slug && !slugs.has(tool.slug), 'Tool slugs must be unique.');
  slugs.add(tool.slug);
  assert.ok(tool.title.length >= 30 && tool.description.length >= 80, tool.slug + ' metadata is too short.');

  const html = fs.readFileSync(path.join(root, tool.slug, 'index.html'), 'utf8');
  assert.ok(html.includes('<title>' + tool.title + '</title>'), tool.slug + ' title missing.');
  assert.ok(html.includes('name="description" content="' + tool.description + '"'), tool.slug + ' description missing.');
  assert.ok(html.includes('rel="canonical" href="https://www.docsansar.com/pdfkit/' + tool.slug + '/"'), tool.slug + ' canonical missing.');
  assert.ok(html.includes('<h1'), tool.slug + ' H1 missing.');
  assert.ok(html.includes('id="workspace"'), tool.slug + ' processing workspace missing.');
  assert.ok(html.includes('application/ld+json'), tool.slug + ' structured data missing.');
  assert.ok(html.includes('property="og:title"'), tool.slug + ' Open Graph title missing.');
  assert.ok(!html.includes('href="../' + tool.slug + '/"'), tool.slug + ' should not link to itself as a related tool.');
  assert.ok(html.indexOf('id="workspace"') < html.indexOf('class="container tool-details"'), tool.slug + ' workspace must appear before descriptive SEO content.');
  assert.ok(html.indexOf('id="drop-zone"') < html.indexOf('id="tool-description"'), tool.slug + ' file input must appear before explanatory copy.');
  assert.ok(html.indexOf('id="drop-zone"') < html.indexOf('id="tool-options"'), tool.slug + ' file selection must precede optional settings.');
  assert.ok(html.includes('class="tool-intro container"'), tool.slug + ' compact mobile-first heading missing.');
}

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
assert.equal(sitemap.split('<url>').length - 1, sitemap.split('</url>').length - 1, 'Sitemap URL elements must be well formed.');
for (const tool of tools) {
  assert.ok(sitemap.includes('https://www.docsansar.com/pdfkit/' + tool.slug + '/'), tool.slug + ' missing from sitemap.');
}

const homepage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(homepage.indexOf('id="tools"') < homepage.indexOf('class="home-support container"'), 'Homepage must show tool choices before explanatory content.');
for (const tool of tools) {
  assert.ok(homepage.includes('href="' + tool.slug + '/"'), tool.slug + ' must be linked from the homepage.');
}


const appJs = fs.readFileSync(path.join(root, 'assets/js/app.js'), 'utf8');
assert.ok(appJs.includes("document.querySelectorAll('.tool-card[data-tool]')"), 'Only interactive tool selectors should be handled as in-page controls.');

const css = fs.readFileSync(path.join(root, 'assets/css/app.css'), 'utf8');
assert.ok(css.includes('/* Mobile-first Doc Sansar product experience */'), 'Shared mobile-first design system missing.');
assert.ok(css.includes('@media(min-width:600px)') && css.includes('@media(min-width:900px)'), 'Responsive enhancements must be progressive from a mobile base.');
assert.ok(css.includes('prefers-reduced-motion:reduce'), 'Reduced-motion preference must be respected.');
assert.ok(css.includes('#run-tool{width:100%'), 'Primary action must be full-width on small screens.');
console.log('PDFKit SEO and mobile-first design contracts passed.');
