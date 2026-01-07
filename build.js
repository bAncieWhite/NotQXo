const fs = require('fs');
const path = require('path');
const marked = require('marked');

const site = {
  title: 'Gauteng Local Blog',
  url: 'https://yourdomain.example', // update to your real domain
  description: 'A local blog targeting Gauteng, South Africa with accessible, neutral design.'
};

const root = __dirname;
const contentDir = path.join(root, 'content');
const templatesDir = path.join(root, 'templates');
const distDir = path.join(root, 'dist');
const assetsDir = path.join(root, 'assets');

function ensureDir(p) { if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true }); }
ensureDir(distDir);
ensureDir(path.join(distDir, 'posts'));
ensureDir(path.join(distDir, 'assets'));

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const name of fs.readdirSync(src)) {
    const s = path.join(src, name);
    const d = path.join(dest, name);
    if (fs.statSync(s).isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}
copyDir(assetsDir, path.join(distDir, 'assets'));

const baseTpl = fs.readFileSync(path.join(templatesDir, 'base.html'), 'utf8');
const postTpl = fs.readFileSync(path.join(templatesDir, 'post.html'), 'utf8');
const indexTpl = fs.readFileSync(path.join(templatesDir, 'index.html'), 'utf8');

const posts = [];
for (const file of fs.readdirSync(contentDir).filter(f => f.endsWith('.md'))) {
  const filePath = path.join(contentDir, file);
  const raw = fs.readFileSync(filePath, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  let meta = {}, body = raw;
  if (m) {
    const fm = m[1];
    body = m[2];
    for (const line of fm.split('\n')) {
      const i = line.indexOf(':');
      if (i > -1) {
        const k = line.slice(0, i).trim();
        const v = line.slice(i + 1).trim();
        meta[k] = v;
      }
    }
  }
  const htmlBody = marked.parse(body);
  const slug = file.replace(/\.md$/, '');
  const outputHtml = baseTpl.replace(/{{title}}/g, meta.title || slug).replace(/{{description}}/g, meta.description || site.description).replace(/{{content}}/g, postTpl.replace(/{{title}}/g, meta.title || '').replace(/{{content}}/g, htmlBody));
  fs.writeFileSync(path.join(distDir, 'posts', slug + '.html'), outputHtml);
  posts.push({ slug, meta });
}

// index
const list = posts.map(p => `\n<li><a href="/posts/${p.slug}.html">${p.meta.title}</a></li>`).join('\n');
const indexHtml = baseTpl.replace(/{{title}}/g, site.title).replace(/{{description}}/g, site.description).replace(/{{content}}/g, indexTpl.replace(/{{list}}/g, list));
fs.writeFileSync(path.join(distDir, 'index.html'), indexHtml);

// sitemap
const urls = [site.url + '/'].concat(posts.map(p => site.url + '/posts/' + p.slug + '.html'));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url>\n    <loc>${u}</loc>\n  </url>`).join('\n')}\n</urlset>`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);

console.log('Build complete —', posts.length, 'posts built.');
