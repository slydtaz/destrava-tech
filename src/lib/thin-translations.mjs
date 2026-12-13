// Identifica traduções EN/ES que ficaram como resumo do guia em português.
// Elas continuam disponíveis para leitura, mas recebem noindex e saem do
// sitemap: página curta repetindo conteúdo em outro idioma é exatamente o
// tipo de "conteúdo de baixo valor" que derruba revisão de AdSense.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), 'src/content/guias');
const LANGS = ['en', 'es'];
const MIN_WORDS = 700;
const MIN_RATIO = 0.6;

function countWords(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const parts = raw.split('---');
  const body = parts.length >= 3 ? parts.slice(2).join('---') : raw;
  return body.split(/\s+/).filter(Boolean).length;
}

let cache;

export function thinTranslationPaths() {
  if (cache) return cache;
  const thin = new Set();
  for (const lang of LANGS) {
    const dir = path.join(ROOT, lang);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md')) continue;
      const slug = file.replace(/\.md$/, '');
      const words = countWords(path.join(dir, file));
      const ptFile = path.join(ROOT, 'pt', file);
      const ptWords = fs.existsSync(ptFile) ? countWords(ptFile) : 0;
      const ratio = ptWords > 0 ? words / ptWords : 1;
      if (words < MIN_WORDS || ratio < MIN_RATIO) {
        thin.add(`/${lang}/guias/${slug}/`);
      }
    }
  }
  cache = thin;
  return thin;
}
