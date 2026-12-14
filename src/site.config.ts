// Configuração central do site.
// adsEnabled: NUNCA ativar antes de (1) conta AdSense aprovada no nome do responsável
// adulto, (2) código do publisher configurado, (3) banner de consentimento LGPD ativo.
// Ver docs/pending-actions.md.
export const SITE = {
  name: 'Destrava Tech',
  tagline: 'Tecnologia explicada sem complicação',
  description:
    'Guias práticos de tecnologia em português simples: segurança digital, WhatsApp, inteligência artificial, celular, GitHub, Linux e sistemas. Passo a passo testável, com fontes e data de atualização.',
  // Provisório — trocar pela URL real após o deploy.
  url: 'https://destrava-tech-rho.vercel.app',
  locale: 'pt-BR',
  adsEnabled: false,
  // E-mail oficial de contato/suporte (criado no Gmail).
  contactEmail: 'destravatech.suporte@gmail.com',
  // Webhook do Make que recebe as dicas (POST JSON do formulário /dicas/).
  // É uma URL pública de recebimento: qualquer visitante pode vê-la no HTML gerado.
  // Limites antiabuso ficam no navegador (3/hora, 10/dia por sessão) + honeypot.
  // Para trocar sem editar código, defina PUBLIC_TIPS_WEBHOOK_URL no build (Vercel).
  tipsWebhookUrl: 'https://hook.us2.make.com/m5ue5ou7gl94qgl2n1g7oii5u9bhvell',
  // Dados legais do responsável pelo projeto (Privacidade e Termos).
  legal: {
    responsible: 'Artur Fernandes Macêdo Vinhas',
    city: 'Saubara',
    state: 'Bahia',
  },
  author: {
    name: 'Artur Fernandes Macêdo Vinhas',
    shortName: 'Artur Vinhas',
    slug: 'artur-vinhas',
    initials: 'AV',
    role: 'Autor e editor',
    bio: 'Estudante de tecnologia e autor do Destrava Tech. Escreve guias práticos para quem quer resolver problemas digitais sem depender de jargão.',
  },
} as const;

export const PILLARS = {
  seguranca: {
    label: 'Segurança digital',
    description: 'Golpes, senhas e proteção no dia a dia',
  },
  whatsapp: {
    label: 'WhatsApp',
    description: 'Recursos, privacidade e Meta AI',
  },
  ia: {
    label: 'IA na prática',
    description: 'Inteligência artificial para estudos e tarefas',
  },
  celular: {
    label: 'Celular',
    description: 'Armazenamento, bateria, dados e apps',
  },
  github: {
    label: 'GitHub e código',
    description: 'Git, GitHub, portfólio e publicação de projetos',
  },
  linux: {
    label: 'Linux',
    description: 'Terminal, distros e comandos do dia a dia',
  },
  sistemas: {
    label: 'Sistemas',
    description: 'Windows, macOS, Android, iOS e backup',
  },
  politica: {
    label: 'Política e cidadania',
    description: 'Leis, partidos e votações em fontes oficiais',
  },
  ciencia: {
    label: 'Ciência e descobertas',
    description: 'Pesquisas explicadas com fonte primária',
  },
} as const;

export type PillarKey = keyof typeof PILLARS;