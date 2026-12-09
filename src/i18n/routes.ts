import { localizedPath } from './index';
import type { Lang } from './index';

/**
 * Rotas traduzidas disponíveis, resolvidas em tempo de build.
 * Guardamos caminhos SEM prefixo de idioma para comparar com o path "bare".
 * Usado pelo seletor de idioma e pelos links do header/footer para não
 * gerar 404 em páginas que ainda só existem em português.
 */
function toRoute(file: string, prefix: string): string | null {
  const rel = file.replace(prefix, '').replace(/\.astro$/, '');
  if (rel.includes('[')) return null; // rotas dinâmicas: resolvidas por coleção
  if (rel === '' || rel === '/index') return '/';
  const clean = rel.replace(/\/index$/, '/');
  return clean.endsWith('/') ? clean : `${clean}/`;
}

function routesFrom(glob: Record<string, unknown>, prefix: string): Set<string> {
  const set = new Set<string>();
  for (const file of Object.keys(glob)) {
    const route = toRoute(file, prefix);
    if (route) set.add(route);
  }
  return set;
}

const enPages = routesFrom(import.meta.glob('/src/pages/en/**/*.astro'), '/src/pages/en');
const esPages = routesFrom(import.meta.glob('/src/pages/es/**/*.astro'), '/src/pages/es');

const enGuides = new Set(
  Object.keys(import.meta.glob('/src/content/guias/en/*.md')).map((file) =>
    file.replace('/src/content/guias/en/', '').replace(/\.md$/, '')
  )
);
const esGuides = new Set(
  Object.keys(import.meta.glob('/src/content/guias/es/*.md')).map((file) =>
    file.replace('/src/content/guias/es/', '').replace(/\.md$/, '')
  )
);

export function barePath(pathname: string): string {
  const clean = pathname.replace(/\/(en|es)(?=\/|$)/, '') || '/';
  if (clean === '' || clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function hasTranslation(lang: Lang, pathname: string): boolean {
  if (lang === 'pt') return true;
  const bare = barePath(pathname);
  const pages = lang === 'en' ? enPages : esPages;
  const guides = lang === 'en' ? enGuides : esGuides;
  if (bare === '/guias/') return pages.has('/guias/');
  const guideMatch = bare.match(/^\/guias\/([^/]+)\/$/);
  if (guideMatch) return guides.has(guideMatch[1]);
  return pages.has(bare);
}

/** Href localizado quando existe tradução; caso contrário, mantém o PT. */
export function resolveHref(lang: Lang, href: string): string {
  if (lang === 'pt') return href;
  return hasTranslation(lang, href) ? localizedPath(lang, href) : href;
}
