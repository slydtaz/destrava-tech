// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { thinTranslationPaths } from './src/lib/thin-translations.mjs';

/**
 * Checklists em markdown viram <input type="checkbox" disabled> sem nome acessível.
 * Este integration roda depois do build e copia o texto do item para aria-label.
 */
function fixTaskCheckboxLabels() {
  return {
    name: 'fix-task-checkbox-labels',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const dist = fileURLToPath(dir);
        const walk = (folder) => {
          for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
            const full = path.join(folder, entry.name);
            if (entry.isDirectory()) walk(full);
            else if (entry.name.endsWith('.html')) {
              const html = fs.readFileSync(full, 'utf8');
              let changed = false;
              const fixed = html.replace(
                /<li class="task-list-item">(<input type="checkbox"[^>]*>)([\s\S]*?)<\/li>/g,
                (match, input, rest) => {
                  if (/aria-label=/.test(input)) return match;
                  const label = rest
                    .replace(/<[^>]+>/g, ' ')
                    .replace(/&[a-z#0-9]+;/gi, ' ')
                    .replace(/\s+/g, ' ')
                    .trim()
                    .slice(0, 160);
                  if (!label) return match;
                  changed = true;
                  return `<li class="task-list-item"><input type="checkbox" disabled aria-label="${label.replace(/"/g, '&quot;')}">${rest}</li>`;
                }
              );
              if (changed) fs.writeFileSync(full, fixed);
            }
          }
        };
        walk(dist);
      },
    },
  };
}

// URL de produção provisória (subdomínio gratuito). Trocar quando o deploy for decidido.
// Ver docs/decisions/ADR-001-plataforma.md e docs/pending-actions.md.
export default defineConfig({
  site: 'https://destrava-tech-rho.vercel.app',
  integrations: [
    sitemap({
      xslURL: '/sitemap.xsl',
      // Traduções que ficaram como resumo (curtas ou muito menores que o PT)
      // não entram no sitemap: página fina repete conteúdo e conta como baixo valor.
      filter: (page) => !thinTranslationPaths().has(new URL(page).pathname),
      i18n: {
        defaultLocale: 'pt-BR',
        locales: { 'pt-BR': 'pt-BR', en: 'en', es: 'es' },
      },
    }),
    fixTaskCheckboxLabels(),
  ],
  build: {
    format: 'directory',
  },
});
