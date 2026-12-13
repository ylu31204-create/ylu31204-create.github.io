const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve('public');
const posts = JSON.parse(fs.readFileSync('public/search.json','utf8'));
assert(Array.isArray(posts));
const expected = ['/', '/about/', '/archives/', '/atom.xml', '/404.html', '/mountains.svg','/tags/','/categories/','/articles.json','/sitemap.xml','/robots.txt','/site.js', ...posts.map(p => '/'+p.path)];
function check(url, source) {
  const rel = decodeURIComponent(new URL(url, 'https://local.invalid/').pathname);
  const file = path.join(root, rel, rel.endsWith('/') ? 'index.html' : '');
  assert(file.startsWith(root + path.sep) && fs.existsSync(file), source+' links to missing '+url);
}
for (const url of expected) check(url,'site');
let count = 0;
for (const file of fs.readdirSync(root, {recursive:true})) {
  if (!file.endsWith('.html')) continue;
  const html = fs.readFileSync(path.join(root,file),'utf8');
  assert(html.includes('</html>') && html.includes('<main>'),file+' has no layout');
  for (const [,url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    if (!url.startsWith('//')) check(url,file);
  }
  count++;
}
const articles=JSON.parse(fs.readFileSync('public/articles.json','utf8'));
assert.equal(articles.length,posts.length);
for(const article of articles){
  const page=fs.readFileSync(path.join(root,article.path,'index.html'),'utf8');
  assert(page.includes('class="prose"'));
  if(page.includes('data-comments="true"'))assert(page.includes(article.key));
}
console.log('Verified '+count+' pages and '+posts.length+' indexed posts.');
