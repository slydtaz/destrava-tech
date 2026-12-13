// Quais caminhos existem de verdade em cada idioma.
// Usado para não anunciar hreflang apontando para página que não existe
// (o fallback antigo mandava todo mundo para a home, o que o Google trata
// como alternativa inválida).
import fs from 'node:fs';
import path from 'node:path';

const PAGES = path.resolve(process.cwd(), 'src/pages');
const CONTENT = path.resolve(process.cwd(), 'src/content/guias');

const STATIC_BY_LANG = {
  pt: ['/', '/contato/', '/sobre/', '/privacidade/', '/termos/', '/guias/', '/autor/artur-vinhas/'],
  en: ['/', '/contato/', '/sobre/', '/privacidade/', '/termos/', '/guias/', '/autor/artur-vinhas/'],
  es: ['/', '/contato/', '/sobre/', '/privacidade/', '/termos/', '/guias/', '/autor/artur-vinhas/'],
};

const cache = new Map();

function build(lang) {
  const set = new Set(STATIC_BY_LANG[lang] ?? []);
  const dir = path.join(CONTENT, lang);
  if (fs.existsSync(dir)) {
    for (const file of fs.readdirSync(dir)) {
      if (file.endsWith('.md')) set.add(`/guias/${file.replace(/\.md$/, '')}/`);
    }
  }
  return set;
}

export function existingPaths(lang) {
  if (!cache.has(lang)) cache.set(lang, build(lang));
  return cache.get(lang);
}

// `pathname` chega com prefixo de idioma (ou sem, no caso do PT).
export function barePath(pathname) {
  const clean = pathname.split('?')[0].split('#')[0];
  const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
  for (const lang of ['en', 'es']) {
    if (withSlash === `/${lang}/`) return '/';
    if (withSlash.startsWith(`/${lang}/`)) return withSlash.slice(lang.length + 1);
  }
  return withSlash;
}

export function langHasBarePath(lang, pathname) {
  return existingPaths(lang).has(barePath(pathname));
}

export { PAGES };
