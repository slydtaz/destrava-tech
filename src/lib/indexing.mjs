// Política de indexação do site.
// O AdSense reprovou o site duas vezes por "conteúdo de baixo valor".
// Para deixar o índice coerente com o que o site é de fato (guias de tecnologia em PT):
// - páginas EN/ES ficam acessíveis pelo seletor, mas fora do índice (tradução automática
//   resumida e espelho do mesmo conteúdo);
// - /buscar/ é ferramenta, não página de conteúdo;
// - pilares pausados (política e ciência) saem do índice e das listagens até o site
//   ter autoridade para sustentar temas sensíveis.
export const PAUSED_PILLARS = ['politica', 'ciencia'];

export const PAUSED_GUIDE_SLUGS = new Set([
  'como-funcionam-os-partidos-politicos',
  'como-acompanhar-um-projeto-de-lei',
  'como-consultar-voto-deputado-senador',
  'como-checar-noticia-politica',
  'fungos-plastico-e-radiacao',
  'car-t-terapia-celular-o-que-ja-trata',
  'ia-que-le-exames-onde-ajuda-onde-erra',
  'energia-solar-recorde-perovskita',
]);

export function normalizePath(pathname) {
  const clean = String(pathname || '/').split('?')[0].split('#')[0];
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function isNoindexPath(pathname) {
  const p = normalizePath(pathname);
  if (p === '/buscar/') return true;
  if (p === '/en/' || p.startsWith('/en/')) return true;
  if (p === '/es/' || p.startsWith('/es/')) return true;
  const m = p.match(/^\/guias\/([^/]+)\/$/);
  if (m && PAUSED_GUIDE_SLUGS.has(m[1])) return true;
  return false;
}

export function isPausedPillar(pillar) {
  return PAUSED_PILLARS.includes(pillar);
}
