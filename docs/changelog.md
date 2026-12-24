# Changelog

## 0.4.7 - 2026-12-24 (publicado)

- **Ferramenta nova: gerador de senha** (`/ferramentas/gerador-de-senha/`) — roda 100% no navegador com `crypto.getRandomValues`, sorteio sem viés, comprimento de 8 a 64, conjuntos de caracteres configuráveis, medidor de entropia em bits, botão de copiar e fallback sem JavaScript. Nenhuma senha é enviada ou salva. Texto de apoio (~900 palavras) e FAQ.
- **Links**: rodapé (“Gerador de senha”), mapa do site e três guias de segurança apontando para a ferramenta.
- **Feed RSS** em `/rss.xml` (30 guias PT de tecnologia, com `<link rel="alternate">` no `<head>`).
- **IndexNow**: arquivo-chave na raiz e envio das URLs do sitemap para Bing/Yandex (sem conta necessária).
- **Verificação**: build 104 páginas; sitemap 52 URLs; gerador testado (20→32 caracteres, só símbolos, limite sem seleção, status, medidor, copiar) e axe 0 violações na página.

## 0.4.6 - 2026-12-24 (publicado)

- **Cópia duplicada removida**: projeto Vercel `slydtx/interface-motion` apagado; `https://interface-motion.vercel.app/` passou a responder 404. Era uma versão antiga completa do site no ar.
- **Política de indexação** (`src/lib/indexing.mjs`): todas as páginas EN/ES (28 guias + 14 páginas estáticas) recebem `noindex, follow` e saem do sitemap; `/buscar/` também; os pilares **Política e cidadania** e **Ciência e descobertas** (8 guias) foram pausados — saem do índice, do sitemap, da home, da lista de guias, do mapa do site e da página do autor. Sitemap: 74 → **51 URLs** (37 guias de tecnologia + 14 páginas do site).
- **hreflang**: só PT (x-default + pt-BR), já que as outras línguas estão fora do índice.
- **Transparência em cada guia**: caixa "Como este guia foi feito" com método, uso de IA como apoio, revisão humana e data da última revisão.
- **Página do autor**: cidade (Saubara/BA), seção "O que não faço" e data do último guia em UTC.
- **Títulos/descrições** de 5 guias ajustados para as consultas que já aparecem no Search Console (ex.: "como funciona o github", "desfazer último commit", "meta ai ou gemini", "hospedar um site no github", "dar merge no github").
- **Verificação**: build 103 páginas; 51 indexáveis e 51 com noindex; axe 0 violações em home, guias, mapa, autor e guia.

## 0.4.5 - 2026-12-14 (publicado)

- **Dados legais preenchidos**: responsável Artur Fernandes Macêdo Vinhas, Saubara/BA, em Privacidade e Termos (PT/EN/ES), com foro da Comarca de Saubara/BA e ressalva do foro do consumidor. Datas para 14/12/2026.
- **GTM condicionado ao consentimento**: o script do Google Tag Manager saiu do `<head>`. O banner de cookies passa a aparecer para todo visitante; “Aceitar” injeta o GTM, “Recusar” não carrega nenhum script do Google. Visita seguinte com aceite carrega direto, sem banner. Privacidade reescrita nos três idiomas para refletir isso.
- **Guia de Wi-Fi unificado**: o antigo `wifi-publico-seguro` foi incorporado ao guia principal (riscos, viagem/hotel, FAQ), que ficou com 1.735 palavras. O antigo virou redirecionamento 308 via `vercel.json`.
- **Verificação**: build 103 páginas; sitemap 74 URLs; teste no navegador: recusar → 0 scripts do Google; aceitar → GTM carregado; retorno com aceite → carrega sem banner; axe 0 violações com o banner visível.

## 0.4.4 - 2026-12-13 (publicado)

- **Pilar “Ciência e descobertas”** com 4 guias em PT, todos com fonte primária e seção “o que é boato”: fungos que degradam plástico e fungos radiotróficos (1.118 palavras), CAR-T (1.129), IA que lê exames (1.138) e recorde solar de perovskita (1.107). Nenhum promete cura; dois têm ressalva explícita de que não são orientação médica.
- **Conteúdo em páginas finas** (subagente + revisão): sobre 264→928 palavras, contato 69→616, dicas 160→791, perguntas frequentes 374→1.131 (21 Q&As), hot 476→924. Sem prazo prometido, sem número inventado.
- **Política de Privacidade reescrita (PT/EN/ES)**: passa a declarar formulários, webhook do Make, Gmail, GTM/GA4, transferência internacional, retenção e o que fica no navegador. Antes dizia “não temos formulários” — era falso e é exatamente o tipo de coisa que o AdSense chama de conteúdo enganoso.
- **Traduções resumidas saem do índice**: guias EN/ES com menos de 700 palavras ou menos de 60% do PT recebem `noindex, follow` e saem do sitemap (103 → 75 URLs). Continuam legíveis para quem chega pelo seletor de idioma.
- **Duplicidade de Wi-Fi**: campo `canonical` no schema; o guia antigo aponta para o principal.
- **HOT**: texto deixa de prometer “30 dias” quando a janela coletada é menor e passa a citar o período real.
- **hreflang**: só é emitido para idioma cujo caminho existe; `/dicas/` caiu de 4 para 2 links.
- **Auditoria AdSense**: relatório em `docs/adsense-audit-2026-12-13.md`, com o que foi aplicado e o que depende de decisão do proprietário.
- **Verificação**: build 104 páginas; auditoria com 29 avisos esperados (1 canonical intencional + 28 exclusões do sitemap) e 0 problemas reais; axe 0 violações em home, privacidade, hot, sobre, contato, dicas e nos 4 guias novos.

## 0.4.3 - 2026-12-13 (publicado)

- **Pilar novo: “Política e cidadania”** — conteúdo institucional, não opinativo. Quatro guias em PT, todos com fontes oficiais: “Como funcionam os partidos políticos no Brasil” (1.170 palavras), “Como uma lei nasce: acompanhe um projeto do começo ao fim” (1.142), “Como consultar o voto de deputados e senadores” (1.119) e “Como checar notícia política antes de compartilhar” (1.132). Fontes: Planalto, TSE, Câmara, Senado, Imprensa Nacional, dados abertos, Comprova, Aos Fatos, Lupa.
- **Decisão editorial**: não foram criados perfis de Lula, Bolsonaro ou de candidatos. O pilar explica procedimento e verificação, que é o que dá para manter correto com fonte pública; perfil de pessoa exigiria apuração contínua e viraria opinião. Cada guia declara que o site não apoia partido nem candidato.
- **Home**: texto de abertura passa a citar política em fonte oficial; grade de pilares com 8 cards e ícones novos para GitHub, Linux e Sistemas (antes só 4 pilares tinham ícone).
- **Guia de checagem**: método de 5 minutos para print, áudio, vídeo cortado e deepfake, com checklist e seção de limitações.
- **Verificação**: build 100 páginas; auditoria 101 documentos, 0 problemas; axe 0 violações na home, na lista, nos guias de lei e de voto; sitemap 99 URLs.

## 0.4.2 - 2026-12-13 (publicado)

- **Guias novos (PT)**: “Assinaturas esquecidas: como achar e cancelar cobranças recorrentes” (1.297 palavras), “Git: como desfazer erros sem apagar seu trabalho” (1.417) e “Golpe do falso emprego: como reconhecer antes de pagar ou enviar dados” (1.321), todos com fontes oficiais (Google Play, Apple, git-scm, Receita Federal, CERT.br) e ilustração própria. Catálogo PT vai a 38 guias; sitemap com 95 URLs.
- **Checklist com progresso salvo**: as listas de passos dos guias agora são interativas. O progresso fica em `localStorage` (`dt-checklist:<rota>:<lista>`, com `try/catch`), aparece como “X de Y marcados” com `aria-live` e botão “Limpar marcações”; o guia lembra o que você já fez ao voltar.
- **Compartilhar no WhatsApp**: botão ao lado de “Copiar link”, com `target="_blank" rel="noopener noreferrer"` e aviso de nova aba para leitor de tela.
- **Verificação**: build 96 páginas; auditoria 97 documentos com 0 problemas; axe 0 violações nos 3 guias novos, na lista de guias e no guia com checklist; progresso restaurado após reload e limpo pelo botão; 3 ilustrações respondendo 200.

## 0.4.1 - 2026-12-10 (local → publicado)

- **Aviso de bloqueador de anúncios**: componente novo (`AdblockNotice.astro`) com detecção 100% local por elemento-isca (`.adsbox`, `.ad-banner`, `#ad-banner-728x90`), sem script externo e sem requisição de rede. Só existe no HTML quando `SITE.adsEnabled = true`; hoje o build não inclui nem o markup nem o script.
- **Comportamento**: cartão fixo, não modal, com `role="status"`, botão de fechar de 44 px, foco visível, contraste 10,4:1 (claro) e 6,9:1 (escuro), texto em PT/EN/ES. Dispensa em `localStorage` (`dt-adblock-dismissed`) com `try/catch`; sem storage, apenas não persiste. Espera o banner de consentimento sair para não empilhar dois avisos fixos.
- **Datas**: `mapa-do-site` e busca passaram a formatar com `timeZone: 'UTC'` (antes, data de frontmatter em UTC meia-noite caía para o dia anterior em UTC-3); `/hot/` usa `T12:00:00Z` com o mesmo fuso.
- **Verificação**: build 93 páginas; auditoria 94 documentos, 0 problemas; axe 0 violações em home, HOT, mapa do site e busca. Teste com `adsEnabled: true`: aviso aparece com bloqueador simulado, some sem bloqueador, fecha por teclado (Enter), não volta após reload e não gera overflow em 320 px. Config revertida para `false` e build final conferido (sem markup, sem script).
- **Pendente**: ativar `adsEnabled` só depois da aprovação do AdSense.

## 0.4.0 - 2026-12-10 (publicado — commits 6774b45..7d0ad94)

Evolução visual sobre a mesma fundação **Swiss Modernism 2.0** (Libre Bodoni + Public Sans, preto editorial + rosa). Nenhuma biblioteca nova: referências como Transitions.dev, Bencho, BoardUI e Aceternity UI foram usadas só como padrão de interação, implementado em Astro/CSS nativo.

- **Tokens**: escala de sombras (`--shadow-sm/md/lg`), raio grande, curva e duração de transição; grid de cards passou a 20rem com sombra e hover discretos.
- **Home**: hero com H1 menor e `text-wrap: balance`, CTA secundária "Ver tópicos HOT" (PT), pilares em 3 colunas sem offset, "Como funciona" em cards numerados (substitui a linha animada) e teaser HOT como painel com ranking numerado.
- **Artigo**: TOC em sidebar `sticky` no desktop e em chips recolhíveis (`details`) no mobile, sempre depois do título e antes do corpo; separadores da byline somem no mobile.
- **Rodapé**: três grupos rotulados (Navegar, Participar, Sobre o site) + marca, em grid responsivo; chaves i18n novas em PT/EN/ES.
- **Formulários**: `/dicas/` em duas colunas no desktop (form + painel explicativo); foco visível em todos os campos; botões com `:active`, `:focus-visible` e `:disabled`.
- **Tabela HOT**: cabeçalho `sticky` e zebra.
- **Verificação**: build 93 páginas; auditoria de links/meta/âncoras com 0 problemas; axe-core 0 violações em home, guias, artigo, HOT, dicas e denúncia; 390/768/1024/1440 px sem overflow, tema claro e escuro conferidos.
- **Publicado**: push na `main` disparou o deploy automático da Vercel; produção em `destrava-tech-rho.vercel.app` serve o build novo (mesmo hash de CSS), sitemap-index com 92 URLs.

## 0.3.3 - 2026-12-09 (LOCAL, não publicado)

- **HOT**: busca por palavra-chave, filtro por tipo, contagem por categoria no seletor, botão “Limpar”, explicação de como ler volume/crescimento e seção “O que estes números não dizem”. Filtros sincronizam com a URL (`q`, `categoria`, `tipo`, `ordenar`).
- **Guias**: busca instantânea na lista, com contagem de resultados e ocultação de seções vazias; combina com o filtro por pilar.
- **Dicas**: contador de caracteres, passo a passo do que acontece com a mensagem e link para o HOT.
- **Denúncia**: contador de caracteres, checklist “Antes de enviar” e orientação para emergências (190/delegacia eletrônica).
- **Home**: bloco com os 5 tópicos HOT de maior crescimento (somente PT), ligando para o guia ou para a lista.
- **Verificação**: build 93 páginas; auditoria 0 problemas; axe 0 violações; mobile 390 px sem overflow e tabela com rolagem própria.
- **Pendente**: push/deploy não autorizado nesta janela.

## 0.3.2 — 2026-12-09 (LOCAL, não publicado)

- **Make corrigido no navegador**: template do Gmail reaberto e salvo por inteiro (`Mensagem de {{2.name}} ({{2.email}})`, assunto, página e mensagem) e assunto do e-mail passou a usar `{{2.subject}}`.
- **Assunto dos e-mails**: `destrava_tech-dica - <nome> - <assunto escolhido>` e `destrava_tech-denuncia - <nome>`, conforme pedido.
- **Site**: workaround do campo “Pagina” removido; mensagem volta ao campo `message` e a página volta a ser a URL real.
- **Verificado**: dica e denúncia de teste chegaram com assunto no formato novo e descrição completa no corpo.

## 0.3.1 — 2026-12-09 (LOCAL, não publicado)

- **Denúncia envia direto**: `/denunciar-conteudo/` deixa de abrir o cliente de e-mail do visitante; o formulário faz POST no webhook do Make com limites (3/hora, 10/dia), honeypot e fallback `mailto:` só em falha.
- **Descrição nos e-mails**: o template do Make está salvo incompleto (termina em “Enviado em”); até ele ser reaberto e salvo, a descrição e a URL viajam no campo “Pagina”, que o e-mail exibe. Tipos e demais campos continuam intactos.
- **Texto borrado**: removidas as animações presas ao scroll (`reveal-up`) e os transforms fracionários do título e das palavras de troca; transição de página virou fade sem `translate`. Cards e parágrafos ficam com opacity 1 e `transform: none`.
- **Guias expandidos**: Wi-Fi público, falso suporte no WhatsApp, tradução com IA e celular no exterior passaram de 339–533 para 1.109–1.251 palavras, com passos verificáveis e sem estatística inventada.
- **Verificação**: build 93 páginas; auditoria 0 problemas; formulários testados de ponta a ponta (e-mails recebidos com descrição); cards sem opacity/transform parciais.
- **Pendente**: push/deploy exige autorização do proprietário; corrigir o template do Make exige login na conta do produto.

## 0.3.0 — 2026-12-09 (LOCAL, não publicado)

Merge da branch `interface-motion` (i18n, tema claro/escuro, movimento) com a `main` (HOT, dicas, denúncias e 21 guias novos). Build local com **93 páginas**.

- **Header**: navegação para HOT, Dicas e Denunciar no desktop e no menu mobile; seletor **PT/EN/ES**, botão de **tema** e botão de **animações**, todos com 44 px e rótulos traduzidos. Em páginas ainda só em português, EN/ES apontam para a home do idioma (sem 404).
- **Tema**: claro/escuro aplicado antes da pintura, persistido em `dt-theme`, preservado no ClientRouter; paleta escura medida (texto 19:1, secundário 7,8:1, destaque 7,5:1). Status de formulário e hover da tabela HOT agora têm variante escura.
- **Idiomas**: 35 guias em PT (14 também em EN/ES), páginas fixas espelhadas em `/en/` e `/es/`, `hreflang`/canonical por idioma, sitemap com i18n.
- **Artigos**: byline “Por Artur Vinhas”, tempo de leitura, caixa do autor e `Person` no JSON-LD (além de TOC e copiar link). Página do autor também em `/en/autor/` e `/es/autor/`, listando os guias do idioma.
- **Correções**: nomes dos 7 pilares (GitHub/Linux/Sistemas), cards de pilar vazios no PT e com “0 guias” no EN/ES, privacidade/termos EN/ES deixam de ser rascunho (data 03/12, foro do domicílio do usuário) e “Sobre” EN/ES nomeia o autor.
- **Verificação**: auditoria de links/meta/âncoras/sitemap com 0 problemas em 92 arquivos HTML; axe-core 4.12.1 com 0 violações em home, HOT, dicas, guias e artigo; tema e idioma testados em navegação client-side; formulário `/dicas/` entregou e-mail pelo webhook após o merge; `/hot/` filtra e ordena no navegador; sitemap 90 URLs e XSL 200.
- **Pendente**: push/deploy exige autorização explícita do proprietário. Commits locais até `70911bf` + os desta rodada.

## 0.2.4 — 2026-11-24 (PUBLICADA 🟢)

Deploy `dpl_87AdpEZevrEvdkRBpT7SNfhaPApD`, production, alias canônico inalterado em https://destrava-tech-rho.vercel.app, executado com autorização explícita do proprietário em 2026-11-24. A 0.2.3 (`dpl_7bvyYkgAEeM19Kpsc4YYBKeTUFgy`) foi a versão anterior no ar.

Verificação no ar: HTTP 200 em home, guias, privacidade PT/EN/ES e nos dois XML; 404 personalizado com GTM; `sitemap-0.xml` com 60 URLs e 180 alternates e a linha `xml-stylesheet` apontando para `/sitemap.xsl` no mesmo domínio; folha XSL 200; arquivo de verificação do Google 200 com a linha exata; `robots.txt` e `ads.txt` 200; `ads.txt` segue com o publisher de previsão. No navegador, `dataLayer` existe, o primeiro script é `gtm.js?id=GTM-WLRH4RGN`, console sem mensagens e texto novo da Privacidade presente. Nenhum push ou merge; commits locais.

- Google Tag Manager `GTM-WLRH4RGN` inserido no `<head>` de `src/layouts/Base.astro` com o trecho enviado pelo proprietário, exatamente como enviado. As 61 páginas geradas contêm o contêiner; não foi inventado `gtm.start`, `<noscript>` ou pageview. As tags dentro do contêiner são configuradas na conta do proprietário.
- `sitemap-index.xml` e `sitemap-0.xml` passam a declarar `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>` pelo `xslURL` do `@astrojs/sitemap`. A folha `public/sitemap.xsl` é local, sem pacote/CDN/rota nova, usa cores literais do design system, cobre claro e escuro e mantém 60 URLs e 180 alternates `hreflang` intactos.
- Textos de privacidade corrigidos em PT/EN/ES, na home e nas três páginas de Privacidade: passam a dizer que o Google Tag Manager é carregado para medir o uso, em vez de negar rastreamento. `SITE.adsEnabled` continua `false` e o banner de consentimento segue desligado.
- Verificação: `npm run build` exit 0 com 61 páginas, 61 HTML com o contêiner, 60 `<loc>`/180 `<xhtml:link>`, `git diff --check` limpo. Commits locais: `9cf9938`, `559e5fe`, `5ec83c3` e o commit de documentação desta entrada.
- **Limitação descoberta:** o Chrome 158 (17/11/2026) desativou XSLT no Stable. No Chromium de teste os XML abriram no visualizador nativo e a folha não foi requisitada; a transformação foi validada com `System.Xml.Xsl.XslCompiledTransform` (índice → 1 entrada; `sitemap-0.xml` → 60 entradas e 180 badges de idioma). Firefox e Safari ainda aplicam a folha; o Google lê o XML cru normalmente. Fazer a aparência funcionar no Chrome exigiria outra abordagem, fora do desenho aprovado.

## 0.2.3 - 2026-11-24 (PUBLICADO 🟢)

Deploy `dpl_7bvyYkgAEeM19Kpsc4YYBKeTUFgy`, aliasado a https://destrava-tech-rho.vercel.app, executado com autorização explícita do proprietário em 2026-11-24. A 0.2.2 (`dpl_45hn5XCYCMqLizgqmvE2EVQs2VMu`) foi a versão anterior no ar.

Verificação feita no ar após o deploy: HTTP 200 com `data-motion-toggle` no HTML e `data-motion` aplicado pelo script inicial antes da pintura, `sitemap-0.xml` com 60 URLs e 180 alternates, botão alternando `on` → `off` com `aria-pressed='false'` e `opacity: 1` no conteúdo, axe-core 4.12.1 com zero violações e 36 verificações aprovadas, console limpo e zero requisição externa. Commit final do código verificado: `eab0f35`; commits seguintes são só documentação.

- Os 24 SVGs e os decores feitos à mão foram trocados por ícones da Lucide copiados inline como texto: sem pacote, CDN ou requisição em runtime. Traços usam `--color-primary` e um detalhe `--color-accent`, acompanhando claro/escuro. Avisos ISC (Lucide) e MIT (Feather) em `docs/third-party-credits.md`.
- Causa de "não vejo animações" investigada: no ar as animações funcionavam; com `prefers-reduced-motion: reduce` o CSS as desligava de propósito. Por decisão do proprietário, **animações agora ligadas por padrão**, sobrescrevendo a preferência do sistema; o botão no header permite desligar.
- Novo botão de animações ao lado do tema, 44×44 px, `aria-pressed` e rótulos em PT/EN/ES. Estado em `dt-motion`, aplicado antes da pintura e preservado no ClientRouter. Movimento desligado mantém todo o conteúdo visível.
- Header em telas de 320 px sem overflow: controles de 44 px preservados e seletor de idioma reduzido para 36 px (acima do mínimo WCAG de 24 px).
- Sitemap intocado (60 URLs / 180 alternates), `SITE.adsEnabled` continua `false`, zero dependência nova. Build limpo (61 páginas).

## 0.2.2 — 2026-11-23 (PUBLICADO 🟢)

Deploy `dpl_45hn5XCYCMqLizgqmvE2EVQs2VMu`, aliasado a https://destrava-tech-rho.vercel.app. Validação no ar: 200 em `/`, `/guias/`, guia PT, `/en/guias/`, `/es/guias/`, `sitemap-index.xml`, `sitemap-0.xml` e `robots.txt`; tema escuro persistiu entre páginas e idiomas, 5 SVGs inline sem `<img>`, barra de progresso, filtro e sumário presentes; console limpo.

- Tema claro/escuro agora sobrevive à navegação cliente: o estado é passado ao documento entrante em `astro:before-swap` e reaplicado em `astro:after-swap`, sem flash.
- Os 24 SVGs de retângulos/círculos viraram traços, arcos e chevrons com `stroke` vindo dos tokens; o SVG passa a ser inline para herdar o tema. Logo, badge, marcadores e exemplo animado também foram trocados.
- Movimento perceptível: transição de página de 200 ms para 280 ms, revelação de cards/cabeçalhos com scroll-driven animations e fallback por `IntersectionObserver`, barra de progresso de leitura em todas as páginas. `prefers-reduced-motion` mantém o estado final visível.
- Utilidades novas: sumário e botão "copiar link" nos guias, filtro por pilar nos índices PT/EN/ES e botão "voltar ao topo" em todas as páginas, com textos nos três idiomas.
- Sitemap: o Google confirmou a leitura correta das 60 páginas; nenhum arquivo foi alterado.
- Build limpo (61 páginas) e commits locais `fb4f49c`, `26e6e7c`, `51813f4`, `35e5fe4`.

## 0.2.1 — 2026-11-23 (PUBLICADO 🟢 — correção de interface)

Deploy `dpl_4K16tto4FUt3G7yL9Br8t5JHE4vB`, aliasado a https://destrava-tech-rho.vercel.app; tamanhos confirmados no ar: 144 px nas páginas fixas, 352 px na capa, 112 px nos guias.

- Ilustrações das páginas fixas e do 404 deixaram de herdar a largura do container (até 1152 px): agora têm limite de 9 rem (144 px), preservando a capa da home em 22 rem (352 px) e a ilustração dos guias em 112 px.
- `width`/`height` adicionados ao `<img>` para reservar a proporção 1:1 e evitar salto de layout.
- Site conectado aos gerenciadores locais existentes: monitor HTTP no Uptime Kuma, card no Grafana e collection `destrava_tech` no Directus (`docs/central-de-links.md`).

## 0.2.0 — 2026-11-23 (PUBLICADO 🟢)

Expansão completa publicada em produção **após autorização explícita e separada do proprietário**. Deploy `dpl_EvtJP37VmYnSphswh29iAet7AFsD` no projeto `slydtx/destrava-tech`, aliasado a https://destrava-tech-rho.vercel.app. Validação no ar: home PT/EN/ES 200; guia 200; arquivo de verificação do Google 200 com a linha exata; `sitemap-index.xml` 200; `sitemap-0.xml` 200 com 60 URLs e 180 alternates; `robots.txt` e `ads.txt` 200; caminho inexistente retorna 404 com a página personalizada. Nenhum push ou merge foi feito; todo o código permanece em commits locais na branch `interface-motion`.

- Home animada em capa de revista (preto/rosa), com estado final legível por padrão e em `prefers-reduced-motion`.
- 14 guias em português, inglês e espanhol (42 páginas de artigo), com aviso visível de tradução automática e prevalência da versão PT nas páginas EN/ES.
- Índices de guias, páginas fixas e home espelhados em `/en/` e `/es/`; 404 personalizada única na raiz.
- Ilustrações locais por pilar e nas 12 páginas fixas; exemplo animado por pilar nos guias.
- Tema claro/escuro com persistência (`dt-theme`), contraste AA verificado nos dois temas e alvos novos de 44 px.
- `sitemap-index.xml` com 60 URLs e 180 alternates `hreflang` (`pt-BR`, `en`, `es`); `ads.txt`, `robots.txt`, `favicon.svg` e arquivo de verificação do Google presentes no build.
- `ads.txt` é previsão apenas: `SITE.adsEnabled` continua `false`; zero anúncio, analytics, cookie de terceiro ou requisição externa.
- 20 tasks executadas em SDD, cada uma com build limpo, commit local e revisão task-scoped antes da próxima.
- QA final aprovado em Chromium: 320/375/768/1024/1280/1440 px, 5 navegações, teclado/foco, reduced motion, skeleton em rede lenta, dois temas, console limpo — `docs/qa-report.md`.

Pendente: apenas as porteiras humanas em `docs/pending-actions.md` (dados legais, revisão editorial, Search Console e AdSense).

## 0.1.1 — 2026-11-23 (PUBLICADO 🟢)

- Publicação autorizada pelo proprietário na **Vercel** (CLI já autenticado): projeto `slydtx/destrava-tech`.
- Endereço oficial: **https://destrava-tech-rho.vercel.app** (nome sem sufixo já estava em uso).
- Canonical, sitemap e robots.txt atualizados para o endereço real; republicado e verificado no ar (artigo 200, sitemap 200, robots 200, 404 correto).
- Política de Privacidade: placeholder do provedor de hospedagem preenchido (Vercel Inc.).
- Modo de gerenciamento escolhido: **Central de links** → `docs/central-de-links.md`.
- `portfolio-registry.json` atualizado: status `published`.
- Pendências restantes: dados legais do responsável + conta AdSense (ver `docs/pending-actions.md`).

## 0.1.0 — 2026-11-23 (MVP, não publicado)

- Pesquisa de mercado com evidências (AdSense oficial + nichos BR) — `docs/evidence-ledger.md`.
- PRD e ADR-001 (Astro estático, hospedagem gratuita).
- Site completo: home, lista de guias por pilar, 10 artigos originais com fontes, sobre, contato, privacidade, termos, 404.
- Nav responsiva com popover nativo + polyfill condicional; header que esconde ao rolar (com fallback JS corrigido para Chromium sem query `scrolled`).
- Design system Swiss editorial (ui-ux-pro-max), fontes self-hosted, contraste AA verificado.
- Estrutura AdSense-ready desativada (AdSlot + ConsentBar LGPD) — ativa só após conta aprovada do responsável.
- QA em navegador real (Chromium 157): 14 verificações aprovadas — `docs/qa-report.md`.
- Registro automático na Central de Gerenciamento (`portfolio-registry.json`).
- Astro telemetry desativada.