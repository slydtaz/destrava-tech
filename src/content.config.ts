import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pillar: z.enum(['seguranca', 'whatsapp', 'ia', 'celular', 'github', 'linux', 'sistemas', 'politica', 'ciencia']),
    lang: z.enum(['pt', 'en', 'es']),
    updated: z.coerce.date(),
    published: z.coerce.date().optional(),
    sources: z
      .array(z.object({ name: z.string(), url: z.string().url() }))
      .optional(),
    // Quando dois guias cobrem o mesmo assunto, o secundário aponta o canonical
    // para o principal (evita conteúdo duplicado aos olhos do Google).
    canonical: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guias };