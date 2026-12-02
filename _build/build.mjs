// Builds one static, pre-translated page per language from page.html.
// Usage: node _build/build.mjs   (run from anywhere)
import { JSDOM } from 'jsdom';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '..');
const SITE = 'https://no-meatproxy.com';

const LANGS = {
  en: { path: '/', locale: 'en_US', name: 'English',
    title: "Don't be a meat proxy · No Meat Proxy",
    desc: "Forwarding your AI agent's questions to coworkers? Read them first and ask in your own words. A nohello-style page for your Slack or Teams profile.",
    copied: 'Copied', selected: 'Selected. Press Ctrl+C to copy.' },
  es: { path: '/es/', locale: 'es_ES', name: 'Español',
    title: 'No seas un meat proxy · No Meat Proxy',
    desc: '¿Les reenvías a tus compañeros las preguntas de tu agente de IA? Léelas primero y pregunta con tus propias palabras. Una página al estilo nohello para tu perfil de Slack o Teams.',
    copied: 'Copiado', selected: 'Seleccionado. Presiona Ctrl+C para copiar.' },
  pt: { path: '/pt/', locale: 'pt_BR', name: 'Português',
    title: 'Não seja um meat proxy · No Meat Proxy',
    desc: 'Encaminhando as perguntas do seu agente de IA para os colegas? Leia-as primeiro e pergunte com as suas próprias palavras. Uma página no estilo nohello para o seu perfil do Slack ou Teams.' },
  fr: { path: '/fr/', locale: 'fr_FR', name: 'Français',
    title: 'Ne sois pas un meat proxy · No Meat Proxy',
    desc: "Tu transfères les questions de ton agent IA à tes collègues ? Lis-les d'abord et pose-les avec tes propres mots. Une page façon nohello pour ton profil Slack ou Teams." },
  de: { path: '/de/', locale: 'de_DE', name: 'Deutsch',
    title: 'Sei kein Meat Proxy · No Meat Proxy',
    desc: 'Leitest du die Fragen deines KI-Agenten einfach an Kollegen weiter? Lies sie zuerst und frag in deinen eigenen Worten. Eine Seite im Stil von nohello für dein Slack- oder Teams-Profil.' },
  it: { path: '/it/', locale: 'it_IT', name: 'Italiano',
    title: 'Non fare il meat proxy · No Meat Proxy',
    desc: 'Inoltri ai colleghi le domande del tuo agente IA? Leggile prima e chiedi con parole tue. Una pagina in stile nohello per il tuo profilo Slack o Teams.' }
};

const HEAD = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>html,body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
`;
const pageSrc = HEAD + fs.readFileSync(path.join(here, 'page.html'), 'utf8');
const langsJs = fs.readFileSync(path.join(here, 'langs.js'), 'utf8');

// Copy/selected strings for the extra languages come from langs.js
const sandbox = {}; new Function('window', langsJs)(sandbox);
for (const [k, L] of Object.entries(sandbox.NMP.langs)) {
  LANGS[k].copied = L.copied; LANGS[k].selected = L.selected;
}

async function render(code) {
  const L = LANGS[code];
  const dom = new JSDOM(pageSrc, {
    url: pathToFileURL(path.join(here, 'page.html')).href + '#' + code,
    runScripts: 'outside-only'
  });
  const { window } = dom;
  const doc = window.document;

  // Run the page's own translation code with langs.js loaded first.
  window.eval(langsJs);
  const inline = [...doc.querySelectorAll('script:not([src])')].find(s => s.textContent.includes('var ES ='));
  window.eval(inline.textContent);

  // Freeze textarea value into markup
  doc.querySelectorAll('textarea').forEach(t => { t.textContent = t.value; });

  // Clean up runtime-only bits
  doc.querySelectorAll('script').forEach(s => s.remove());
  doc.querySelector('meta[name="claude:viewport-fit-sides"]')?.remove();
  doc.querySelectorAll('[data-t]').forEach(el => el.removeAttribute('data-t'));
  doc.querySelectorAll('[data-ta]').forEach(el => el.removeAttribute('data-ta'));
  doc.documentElement.lang = code;

  // Language buttons -> real links
  const group = doc.querySelector('.lang');
  group.setAttribute('role', 'navigation');
  group.innerHTML = Object.entries(LANGS).map(([k, x]) =>
    `<a href="${x.path}" hreflang="${k}" lang="${k}" title="${x.name}"${k === code ? ' aria-current="page"' : ''}>${k.toUpperCase()}</a>`
  ).join('');

  // Head: title, description, canonical, alternates, social, icons, JSON-LD
  const head = doc.head;
  doc.querySelector('title').textContent = L.title;
  const url = SITE + L.path;
  const def = doc.querySelector('.dict p')?.textContent.trim() || '';
  const add = (html) => head.insertAdjacentHTML('beforeend', html + '\n');
  add(`<meta name="description" content="${esc(L.desc)}">`);
  add(`<link rel="canonical" href="${url}">`);
  for (const [k, x] of Object.entries(LANGS)) add(`<link rel="alternate" hreflang="${k}" href="${SITE + x.path}">`);
  add(`<link rel="alternate" hreflang="x-default" href="${SITE}/">`);
  add(`<link rel="icon" href="/favicon.svg" type="image/svg+xml">`);
  add(`<link rel="apple-touch-icon" href="/apple-touch-icon.png">`);
  add(`<meta name="theme-color" content="#2D4BD6">`);
  add(`<meta property="og:type" content="website">`);
  add(`<meta property="og:site_name" content="No Meat Proxy">`);
  add(`<meta property="og:title" content="${esc(L.title)}">`);
  add(`<meta property="og:description" content="${esc(L.desc)}">`);
  add(`<meta property="og:url" content="${url}">`);
  add(`<meta property="og:image" content="${SITE}/og.png">`);
  add(`<meta property="og:image:width" content="1200">`);
  add(`<meta property="og:image:height" content="630">`);
  add(`<meta property="og:locale" content="${L.locale}">`);
  for (const [k, x] of Object.entries(LANGS)) if (k !== code) add(`<meta property="og:locale:alternate" content="${x.locale}">`);
  add(`<meta name="twitter:card" content="summary_large_image">`);
  add(`<meta name="twitter:title" content="${esc(L.title)}">`);
  add(`<meta name="twitter:description" content="${esc(L.desc)}">`);
  add(`<meta name="twitter:image" content="${SITE}/og.png">`);
  const ld = {
    '@context': 'https://schema.org', '@type': 'WebPage', name: L.title, description: L.desc,
    inLanguage: code, url,
    isPartOf: { '@type': 'WebSite', name: 'No Meat Proxy', url: SITE + '/' },
    about: { '@type': 'DefinedTerm', name: 'meat proxy', description: def }
  };
  add(`<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  add(`<style>.lang a { color: var(--muted); font: 500 .78rem var(--f-mono); letter-spacing: .06em; padding: 6px 12px; text-decoration: none; } .lang a[aria-current="page"] { background: var(--ink); color: var(--surface); } .lang a:focus-visible { outline: 3px solid var(--marker); outline-offset: -3px; }</style>`);

  // Runtime scripts: avatars + copy button
  doc.body.insertAdjacentHTML('beforeend', `<script src="/avatars.js"></script>
<script>
document.getElementById('copy').addEventListener('click', function () {
  var ta = document.getElementById('status-text'), st = document.getElementById('copy-status');
  var fallback = function () { ta.focus(); ta.select(); st.textContent = ${JSON.stringify(L.selected)}; };
  try { navigator.clipboard.writeText(ta.value).then(function () { st.textContent = ${JSON.stringify(L.copied)}; }, fallback); }
  catch (e) { fallback(); }
});
</script>`);

  const html = '<!doctype html>\n' + doc.documentElement.outerHTML + '\n';
  const dir = path.join(out, L.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  window.close();
  return { code, url, bytes: html.length };
}

function esc(s) { return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

const results = [];
for (const code of Object.keys(LANGS)) results.push(await render(code));
fs.copyFileSync(path.join(here, 'avatars.js'), path.join(out, 'avatars.js'));

// sitemap.xml with hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const alts = Object.entries(LANGS).map(([k, x]) => `    <xhtml:link rel="alternate" hreflang="${k}" href="${SITE + x.path}"/>`).join('\n') +
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.values(LANGS).map(x => `  <url>\n    <loc>${SITE + x.path}</loc>\n    <lastmod>${today}</lastmod>\n${alts}\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(out, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(results);
