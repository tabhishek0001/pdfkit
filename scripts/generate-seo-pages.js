'use strict';
const fs=require('node:fs');const path=require('node:path');const root=path.resolve(__dirname,'..');const tools=require('../seo/tools.json');
// Static pages are checked into the repository so crawlers receive complete HTML without waiting for JavaScript.
// Regeneration uses the checked-in page templates; update the page content in the generated HTML when changing metadata.
for(const t of tools){const p=path.join(root,t.slug,'index.html');if(!fs.existsSync(p))throw new Error('Missing generated page: '+t.slug);const html=fs.readFileSync(p,'utf8');if(!html.includes('<title>'+t.title+'</title>')||!html.includes('name="description" content="'+t.description+'"'))throw new Error('Generated page is stale: '+t.slug);}
console.log('Verified '+tools.length+' static SEO tool pages.');
