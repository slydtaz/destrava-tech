import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../site.config';
import { slugFromId } from '../i18n';
import { isPausedPillar } from '../lib/indexing.mjs';

const esc = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const guias = (await getCollection('guias', ({ data }) => !data.draft && data.lang === 'pt'))
    .filter((g) => !isPausedPillar(g.data.pillar))
    .sort((a, b) => b.data.updated.valueOf() - a.data.updated.valueOf())
    .slice(0, 30);

  const items = guias
    .map((g) => {
      const url = new URL(`/guias/${slugFromId(g.id)}/`, SITE.url).href;
      return [
        '    <item>',
        `      <title>${esc(g.data.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${g.data.updated.toUTCString()}</pubDate>`,
        `      <description>${esc(g.data.description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '  <channel>',
    `    <title>${esc(SITE.name)}</title>`,
    `    <link>${SITE.url}/</link>`,
    `    <description>${esc(SITE.description)}</description>`,
    '    <language>pt-BR</language>',
    `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
