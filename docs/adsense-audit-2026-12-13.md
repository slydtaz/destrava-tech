# Auditoria AdSense — "Conteúdo de baixo valor"

**Data:** 2026-12-13 · **Snapshot do build:** 18:58 (o `dist/` foi regerado às 18:52 durante a auditoria) · **Modo:** somente leitura (nenhum arquivo de `src/` ou `dist/` foi alterado; nenhum comando Git executado).

## 0. Escopo, método e limites

**O que foi inspecionado:** `src/pages/**`, `src/components/**`, `src/i18n/**`, `src/content/guias/{pt,en,es}/*.md`, `src/content/data/topicos-30dias.json`, `src/site.config.ts`, `src/layouts/Base.astro`, `public/{ads.txt,robots.txt}`, `dist/**` (HTML gerado, sitemap), `docs/pending-actions.md`, `docs/changelog.md`.

**Política usada como referência:** páginas oficiais do AdSense consultadas em 2026-12-13 — [Requisitos de qualificação](https://support.google.com/adsense/answer/9724) (conteúdo próprio, políticas, 18+) e [Páginas prontas para o AdSense](https://support.google.com/adsense/answer/7299563) (conteúdo "exclusivo, original e relevante", navegação clara, cuidado com conteúdo externo). As categorias de política usadas abaixo são as do briefing; onde não confirmei o texto oficial, está escrito "verificar na documentação oficial".

**Limites honestos:**

1. O Google não informa qual item específico gerou "Conteúdo de baixo valor". Tudo aqui é **achado verificável no código + hipótese ranqueada**, não sentença.
2. O repositório mudou durante a auditoria: o pilar `ciencia` foi criado às 18:48 e 4 guias às 18:49–18:51; o `dist/` foi reconstruído às 18:52. Números abaixo refletem o snapshot de 18:58.
3. Não abri o painel do GTM nem do AdSense. O que o contêiner dispara é conhecido apenas por `docs/pending-actions.md` (item 19), não por inspeção da conta.
4. Spot-check de 6 URLs citadas como fonte: 5 responderam 200, 1 respondeu 403 por bloqueio anti-bot. Não encontrei fonte inventada, mas não validei todas.

---

## 1. Resumo executivo (priorizado)

1. **ALTA — a Política de Privacidade em PT afirma o oposto do que o site faz.** Ela diz "não tem formulários" e "não usamos cookies de rastreamento nem analytics de terceiros" (`src/pages/privacidade.astro:30-32`), mas existem 2 formulários que enviam nome/e-mail/mensagem para um webhook externo (`src/pages/dicas.astro:28-71`, `src/pages/denunciar-conteudo.astro:49-92`) e o GTM está em 104 das 105 páginas, com GA4 já disparando pageview (documentado em `docs/pending-actions.md:47`). É o defeito mais grave e o mais fácil de provar a um revisor.
2. **ALTA — 28 das 74 páginas de guia são traduções automáticas abreviadas** (EN/ES), com 26%–44% do tamanho do original PT e aviso na própria página de que foram "traduzidas automaticamente" (`src/i18n/en.ts:48`). Duplicata parcial auto-gerada é o candidato nº 1 a "conteúdo de baixo valor" — e o site se autoincrimina no aviso.
3. **MÉDIA-ALTA — repetição e escala visíveis:** dois guias PT sobre o mesmo assunto (Wi-Fi público, duas URLs indexadas), 21 guias publicados em um único dia (03/12, o dia da reprovação) e 11 em 13/12.
4. **MÉDIA — `/hot/` atribui ao Google Trends volumes absolutos e um período de "30 dias" cuja fonte cobre 4 dias** (`30/11 a 03/12/2026`), com 6 dos 20 tópicos sem página de destino.
5. **MÉDIA — 82 links `hreflang` apontam para URLs que não existem**, em 41 páginas — sinal técnico de site mal montado, do tipo que revisor automático penaliza.

O conteúdo dos guias PT **não** é o problema (ver §4). Corrigir "texto curto" nos guias seria corrigir o alvo errado.

---

## 2. Inventário de tipos de página (snapshot 18:58)

| Tipo | Qtd | Rota / arquivo | Observação |
|---|---|---|---|
| Home PT / EN / ES | 3 | `src/pages/index.astro` → `HomePage.astro`; `en/index.astro`; `es/index.astro` | Mesmo componente; EN/ES com aviso de tradução automática |
| Índice de guias PT / EN / ES | 3 | `guias/index.astro`; `en/guias/index.astro`; `es/guias/index.astro` | Lista + busca client-side |
| Guia individual PT | 46 | `guias/[...id].astro` → `GuidePage.astro` | 1.109–2.073 palavras de corpo (média 1.355) |
| Guia individual EN | 14 | `en/guias/[...id].astro` | 336–704 palavras (média ~589) |
| Guia individual ES | 14 | `es/guias/[...id].astro` | 348–778 palavras (média ~606) |
| Pilar Política e cidadania | 4 | guias PT `pillar: politica` | Institucional, com fonte oficial |
| Pilar Ciência e descobertas | 4 | guias PT `pillar: ciencia` (2 são saúde: CAR-T, IA em exames) | Criados em 13/12 18:49–18:51 |
| HOT | 1 | `hot.astro` + `topicos-30dias.json` | Tabela de tendências |
| Dicas (formulário) | 1 | `dicas.astro` | POST para webhook Make |
| Denunciar conteúdo (formulário) | 1 | `denunciar-conteudo.astro` | POST para o mesmo webhook |
| Sobre | 3 | `sobre.astro`, `en/sobre.astro`, `es/sobre.astro` | |
| Contato | 3 | `contato.astro` + EN/ES | Só e-mail |
| Privacidade | 3 | `privacidade.astro` + EN/ES | **PT divergente de EN/ES** |
| Termos | 3 | `termos.astro` + EN/ES | |
| FAQ | 1 | `perguntas-frequentes.astro` | |
| Glossário | 1 | `glossario.astro` | 24 verbetes com link para guia |
| Autor | 3 | `autor/artur-vinhas.astro` + EN/ES | |
| Mapa do site | 1 | `mapa-do-site.astro` | Lista de links gerada |
| Buscar | 1 | `buscar.astro` | Resultados só via JS |
| Política editorial | 1 | `politica-editorial.astro` | |
| 404 | 1 | `404.astro` | Repete o bloco em 3 idiomas |
| Verificação Google | 1 | `googlee2e464378dc22f96.html` | Arquivo de posse, não é página |

Totais: **105 HTML** em `dist/`, **103 URLs** em `sitemap-0.xml`, **74 páginas de guia**, **31 páginas de serviço/institucionais**.

---

## 3. Achados por tipo de página

| Tipo de página | Severidade | Política | Evidência | Mudança recomendada | Por quê |
|---|---|---|---|---|---|
| Privacidade (PT) | **ALTA** (confirmado) | Divulgação de privacidade/cookies (LGPD/GDPR) + Conteúdo misrepresentativo/enganoso | `privacidade.astro:30-32`: "**Nenhum dado pessoal identificável.** O site não tem cadastro, formulários, comentários nem newsletter. Não usamos cookies de rastreamento nem ferramentas de analytics de terceiros". Contraprova: 2 formulários (`dicas.astro:28`, `denunciar-conteudo.astro:49`), webhook externo (`site.config.ts:20`, `dicas.astro:231`), GTM em 104/105 páginas (`Base.astro:40`), GA4 ativo (`docs/pending-actions.md:47`). Também `privacidade.astro:43-44` nega chamadas externas. | Reescrever §2 e §3: (a) listar os dois formulários, os campos coletados, o processador (Make) e a transferência internacional; (b) declarar GTM/GA4 com finalidade e base legal; (c) declarar retenção e como excluir. Alinhar PT com EN/ES, que já foram corrigidos. | Contradição factual em documento legal é o tipo de coisa que revisor humano lê literalmente. Além de risco de política, destrói confiança (E-E-A-T). |
| Dicas + Denunciar (formulários) | **ALTA** (confirmado) | Divulgação de privacidade/cookies | Formulários coletam nome, e-mail, mensagem, URL e `sessionToken`, e fazem `fetch` para `hook.us2.make.com/...` (`dicas.astro:214-235`; `denunciar-conteudo.astro:221-241`). Nenhuma página de privacidade cita Make, transferência para os EUA ou prazo de retenção (grep por Make, webhook, transferência e retenção = 0 ocorrências). | Divulgar o processador e a transferência; definir retenção (ex.: 6–12 meses) e canal de exclusão; considerar trocar o webhook por endpoint próprio com validação server-side. | Dado pessoal sai do Brasil por um terceiro não divulgado. LGPD art. 18 + transparência; e é exatamente a seção que o AdSense manda ter. |
| Guias EN/ES (28 páginas) | **ALTA** (confirmado, causa provável) | Inventory valioso / conteúdo de baixo valor + Conteúdo replicado | Aviso próprio: "This page was translated automatically" (`src/i18n/en.ts:48`; `TranslationNotice.astro:15`). Tamanho: PT 1.109–2.073 palavras × EN/ES 336–778 (ex.: `ia-para-traduzir-textos-com-seguranca` 1.109 PT → 336 EN / 348 ES; `wifi-publico-como-proteger-seus-dados` 1.301 PT → 366 EN / 380 ES). Seções inteiras do PT não existem no EN (o guia do Pix PT tem "roteiro em 4 passos", tabela de 7 golpes, checklist de 30s e 4 perguntas frequentes; o EN tem 4 seções). Fontes diferentes para o mesmo artigo (PT: BCB/Febraban/CERT.br; EN: blog do BB, blog do Mercado Pago, SERPRO). | Escolher um caminho: (a) `noindex` nas EN/ES até tradução humana integral; (b) publicar tradução completa e revisada; (c) remover EN/ES. Parar de anunciar "translated automatically" em página indexável. | Tradução automática abreviada é duplicata parcial de conteúdo já indexado, sem valor agregado — o exemplo canônico de baixo valor. 38% das páginas de guia estão nesse estado. |
| Guias PT (46) | **BAIXA** | Inventory valioso | 1.109–2.073 palavras, fontes citadas, checklist, FAQ, data de atualização (`GuidePage.astro:96-99`, `158-184`). Estrutura original, sem texto copiado identificado. | Nenhuma ação de "engrossar texto". Manter. | Este é o ativo do site. Ver §4. |
| Guias PT: par duplicado Wi-Fi | **MÉDIA-ALTA** (confirmado) | Conteúdo replicado + baixo valor | `guias/wifi-publico-seguro/` ("Wi-Fi público: como usar sem expor seus dados", 12/03) e `guias/wifi-publico-como-proteger-seus-dados/` ("Wi-Fi público: como proteger seus dados", 12/09) — mesma intenção de busca, seções sobrepostas (cadeado/HTTPS, VPN, portal cativo, checklist). Ambas no sitemap e no índice. | Consolidar em uma URL (301) ou diferenciar claramente o escopo (ex.: uma é "hotel/aeroporto", outra "Android/iPhone passo a passo"). | Duas páginas competindo pela mesma consulta é "repetitive content" e reduz a percepção de curadoria. |
| Guias PT: pilar Política (4) | **BAIXA** (confirmado) | Inventory valioso; eventos sensíveis | `como-funcionam-os-partidos-politicos.md:21` declara "O Destrava Tech não apoia partido, candidato ou governo"; `como-checar-noticia-politica.md:21` idem. Nenhum perfil de candidato. Fontes: Planalto, TSE, Câmara, Senado, Comprova, Aos Fatos, Lupa. | Manter, com rotina de revisão (regras eleitorais mudam) e data visível. | É conteúdo institucional útil e apartidário; ver §6 para os riscos reais (frescor e escopo, não política). |
| Guias PT: pilar Ciência, 2 de saúde | **MÉDIA** (confirmado o risco; hipótese a violação) | Conteúdo misrepresentativo/enganoso (alegações de saúde) | `car-t-terapia-celular-o-que-ja-trata.md` e `ia-que-le-exames-onde-ajuda-onde-erra.md`, ambos `pillar: ciencia`, publicados 13/12, por autor "estudante de tecnologia" (`site.config.ts:26-27`). O CAR-T tem ressalva ("não é orientação médica", linha 23); o de IA em exames não tem ressalva médica. | Revisão por profissional de saúde antes de indexar; ressalva médica padronizada nos dois; ou manter `draft: true` até lá. | Saúde é YMYL. Conteúdo correto e com fonte primária reduz o risco, mas autoria sem credencial + ausência de ressalva é o que revisor e algoritmo penalizam. |
| HOT | **MÉDIA** (confirmado) | Conteúdo misrepresentativo/enganoso + baixo valor | `topicos-30dias.json:3-4`: período declarado "últimos 30 dias" e fonte "30/11 a 03/12/2026" (4 dias). Coluna "Volume" com valores absolutos (8.500; 20.000) atribuídos ao "Google Trends Brasil" (`hot.astro:36,107`) — o Trends publica índice 0–100, não volume absoluto. 6 dos 20 tópicos não têm página de destino (`link: null`). | Trocar "Volume" por faixa/índice ou remover a coluna; corrigir o período para a janela real; remover linhas sem destino ou marcá-las como "sem guia ainda" de forma explícita. | Página de tendência com número inventado e período errado é o clássico "thin content" com risco de alegação enganosa. E é a página que o Google ainda nem indexa (`pending-actions.md:54`). |
| Home PT/EN/ES | **MÉDIA** (confirmado) | Misleading + baixo valor (EN/ES) | Home PT inclui bloco "HOT: o que o Brasil está buscando" com os mesmos números de 4 dias (`HomePage.astro:135-157`). Home EN/ES repete a grade com 14 guias e aviso de tradução automática (`HomePage.astro:44`). | Herda a correção do HOT; para EN/ES, enquanto forem MT, considerar `noindex` ou remover do índice. | A home é a primeira página que revisor e crawler veem. |
| FAQ | **MÉDIA** (confirmado) | Misleading | `perguntas-frequentes.astro:40`: "não tem cadastro, formulários, comentários nem analytics de terceiros" (falso). `:24`: "Cada guia mostra a data de publicação e a data da última atualização" — a UI mostra só "Atualizado em" (`GuidePage.astro:96-99`) e 4 guias PT não têm `published`. | Corrigir as duas respostas; se quiser mostrar data de publicação, adicionar ao template e preencher o frontmatter. | FAQ é onde o leitor (e o revisor) procura a versão resumida da verdade do site. |
| Política editorial + Sobre + Autor | **MÉDIA** (confirmado como inconsistência documental) | Misleading / confiança | `politica-editorial.astro:48-51` e `sobre.astro:33` afirmam "revisão humana antes da publicação"; `docs/pending-actions.md:7` registra "**PENDENTE — Ler e revisar os 14 guias** ... sua revisão é o que garante isso". EN/ES omitem a revisão humana e dizem apenas "written with the help of AI" (`en/sobre.astro:42`, `es/sobre.astro:42`). | Fazer a revisão e datar (ou retirar a promessa). Padronizar a frase nos 3 idiomas. Registrar quem revisou, quando. | Prometer processo que o próprio doc diz não ter acontecido é alegação enganosa — e é justamente o argumento que sustenta "conteúdo original e valioso". |
| Técnico: hreflang | **MÉDIA** (confirmado) | Navegação/UX (qualidade técnica) | `Base.astro:92-97` emite `hreflang` para `pt/en/es` em **toda** página, sem checar existência. Resultado no build: **82 links hreflang en/es para URLs inexistentes, em 41 páginas** (ex.: `/guias/docker-primeiros-passos/` declara `/en/guias/docker-primeiros-passos/`, que não existe). O `sitemap` está correto (126 alternates, 0 mortos) — o erro é só no HTML. | Emitir alternate apenas quando `hasTranslation()` (já existe em `src/i18n/routes.ts:47`) for verdadeiro; manter `x-default`. | 82 sinais de URL quebrada em 41 páginas é ruído de crawl e sinal de site descuidado — mas **não** é a causa principal da reprovação. |
| Buscar | **BAIXA-MÉDIA** (confirmado) | Inventory valioso (thin) | `buscar.astro` tem só hero + formulário; resultados são injetados por JS. Sem JS, a página não tem conteúdo; está no sitemap e em `robots.txt` como indexável. | `noindex` na busca interna (padrão da indústria) e retirar do sitemap. | Página de função interna não deve competir por indexação nem diluir a proporção conteúdo/utilitário. |
| Mapa do site | **BAIXA** | Inventory valioso (thin) | `mapa-do-site.astro` é lista gerada de links, sem texto próprio. | Manter (é útil para o leitor), opcionalmente `noindex`. | Baixo risco; só não conta como conteúdo. |
| Contato / 404 | **BAIXA** | Navegação/UX | `contato` ~66 palavras (só e-mail); `404.astro` repete o mesmo bloco em PT/EN/ES, um embaixo do outro. | 404: mostrar um texto + seletor de idioma discreto, não três blocos iguais. | Página curta de contato é normal; 404 triplicado parece descuido. |
| Anúncios (AdSlot / ConsentBar / AdblockNotice) | **BAIXA agora / ALTA quando ativar** | Melhores práticas de anúncios + consentimento | `site.config.ts:13` `adsEnabled: false`; 0 páginas com `adsbygoogle`; 0 páginas com `class="consent-bar"`; GTM sem consentimento em 104 páginas (`Base.astro:40`). `AdSlot` só existe no fim do artigo (`GuidePage.astro:186`), sem intersticial nem anúncio sobre conteúdo. | Antes de ligar anúncios: CMP certificado pelo Google (exigência para tráfego do EEE — confirmar na documentação oficial), consentimento antes de qualquer tag de anúncio, `ads.txt` conferido, política atualizada com a lista de cookies. | Hoje as Better Ads Standards **não** são problema (não há anúncio). O problema é o GTM sem consentimento, que já está no ar. |
| ads.txt | **MÉDIA** (confirmado o conflito documental) | Divulgação de privacidade/cookies / prontidão AdSense | `public/ads.txt` = `google.com, pub-1903855512494155, DIRECT, f08c47fec0942fa0`. `docs/pending-actions.md:34` diz que esse `pub-` é "valor de previsão" e deve ser substituído; `docs/pending-actions.md:44` diz que o `pub-1903855512494155` está conectado no MCP. Os dois não podem estar certos. | Conferir no painel do AdSense qual é o `pub-` real da conta e garantir que `ads.txt` use exatamente esse. | `ads.txt` com ID divergente da conta pode gerar inventário não autorizado e receita não paga — verificar na documentação oficial. E já aparece como "Não encontrado" no painel (`pending-actions.md:55`). |
| Conteúdo perigoso / odioso / adulto / direitos autorais / malware / comportamento desonesto | **BAIXA** (confirmado: não encontrado) | Conteúdo perigoso, odioso, adulto, direitos autorais, malware, desonesto, eventos sensíveis | Todos os guias de golpe são defensivos; nenhuma imagem de terceiros (ilustrações SVG locais em `public/illustrations/`); sem download de executável; fontes self-hosted; nenhum conteúdo adulto ou de ódio; pilar político declara apartidarismo. | Nada a corrigir nesta categoria. | Importante registrar: não é aqui que está o problema. |

---

## 4. O que explica "conteúdo de baixo valor" — e o que não explica

### 4.1 Explica (em ordem de força da evidência)

1. **Duplicata parcial auto-gerada em 28 páginas (EN/ES).** Não é dedução: a página declara "translated automatically" e tem 26%–44% do texto do original. Um revisor que abre `/en/` ou `/es/` vê um artigo truncado que existe, completo, em `/guias/`. Isso é "conteúdo replicado" **e** "baixo valor" ao mesmo tempo. 38% das páginas de guia estão nesse estado.
2. **Repetição de assunto no PT.** O par Wi-Fi (`wifi-publico-seguro` × `wifi-publico-como-proteger-seus-dados`) é o exemplo mais claro: mesma consulta, duas URLs, seções sobrepostas.
3. **Escala de publicação.** 10 guias em 23/11, 21 em 03/12 (o dia da reprovação) e 11 em 13/12 — 42 guias datados em 3 semanas, mais 4 de ciência hoje. Volume alto em pouco tempo, com estrutura idêntica, é o padrão que sistemas anti-spam associam a produção em massa, mesmo quando o texto é bom.
4. **Páginas utilitárias e de tendência convivendo com o editorial.** `/buscar/` (só formulário), `/hot/` (lista de palavras-chave com números de origem duvidosa), `/mapa-do-site/` (lista de links). Elas não são "conteúdo" e diluem a proporção.
5. **Sinais técnicos de descuido.** 82 `hreflang` mortos em 41 páginas; 404 triplicado; `ads.txt` com ID que a própria documentação chama de provisório.
6. **Contradições de confiança.** Privacidade que nega formulários e analytics; política editorial que promete revisão humana enquanto o `pending-actions` diz que ela não foi feita; FAQ que promete data de publicação que a UI não mostra. Nenhuma delas é "texto curto", mas todas dizem ao revisor "não dá para confiar no que este site afirma".

### 4.2 NÃO explica (não corrija isto)

| Hipótese | Veredito | Evidência |
|---|---|---|
| "Os guias são curtos / thin content" | **Falso** | 46 guias PT, 1.109–2.073 palavras de corpo, média 1.355; todos com fontes, checklist e FAQ. |
| "O conteúdo é copiado/raspado" | **Falso** | Texto original; fontes citadas por link; ilustrações próprias; nenhum bloco idêntico a fonte externa encontrado. |
| "Falta privacidade/termos/contato" | **Falso** | Existem nos 3 idiomas, com data e canal. |
| "Falta ads.txt" | **Falso** | Existe em `public/ads.txt` e, segundo `docs/pending-actions.md:55`, responde 200 no ar (o problema é o ID, não a ausência). |
| "Os anúncios cobrem o conteúdo / interstitial" | **Falso hoje** | `adsEnabled: false`; zero `adsbygoogle`; zero banner de consentimento; anúncio previsto só no fim do artigo. |
| "Paywall / login / navegação enganosa" | **Falso** | Nenhum paywall; menu e rodapé consistentes; seletor de idioma cai na home quando não há tradução (`LanguageSelect.astro:28-32`). |
| "Conteúdo adulto/perigoso/odioso" | **Falso** | Nada encontrado. |
| "O problema é o pilar de política" | **Improvável** | Conteúdo institucional, apartidário, com fonte oficial. Ver §6. |
| "O problema é o volume de anúncios" | **Falso** | Não há anúncio algum no HTML. |

**Conclusão operacional:** o adversário é **duplicação auto-gerada + repetição + páginas sem valor próprio + contradições de confiança**. O corpus PT é a parte saudável e deve ser preservado.

---

## 5. EN/ES — risco detalhado

- **Estado:** 14 guias EN + 14 ES = 28 páginas, todas `updated: 2026-11-23`, sem `published`, sem versão humana.
- **Tamanho:** 336–778 palavras contra 1.109–2.073 do PT. Duas são particularmente magras: `ia-para-traduzir-textos-com-seguranca` (336 EN / 348 ES) e `wifi-publico-como-proteger-seus-dados` (366 EN / 380 ES).
- **Aviso visível:** "This page was translated automatically. The Portuguese version is the original and prevails if there is any difference." (`src/i18n/en.ts:48`, renderizado por `TranslationNotice.astro` acima do artigo e da home). O aviso é honesto — e é uma admissão, em página indexável, de que o conteúdo é derivado.
- **Fontes trocadas:** o guia do Pix em PT cita Banco Central, Febraban e CERT.br; em EN cita blog do Banco do Brasil, blog do Mercado Pago e uma notícia do SERPRO. Mesmo artigo, base de evidência diferente. Isso é inconsistência editorial, não só tradução.
- **Consequência AdSense:** o guia EN é uma versão reduzida do PT, sem canonical para o PT (o canonical aponta para si mesmo, `Base.astro:89`). Para o Google, são duas páginas concorrentes sobre o mesmo assunto, uma delas claramente inferior.
- **Risco regulatório de idioma:** as páginas EN/ES ampliam o alcance para UE/EUA, mas a política cita apenas LGPD. Não há menção a GDPR nem a direitos de titulares europeus. "Verificar na documentação oficial" o alcance da EU User Consent Policy antes de servir anúncios a esse tráfego.

**Recomendação:** enquanto não houver tradução humana integral, `noindex` nas 28 páginas e remoção do sitemap. Se a intenção é internacionalizar, traduzir por inteiro e revisar — meia tradução é pior que nenhuma.

---

## 6. Pilar "Política e cidadania" — risco real

**O que não é risco:** o conteúdo é institucional ("como um partido se registra", "como acompanhar um PL", "como consultar voto", "como checar notícia"), com declaração explícita de apartidarismo em cada guia (`como-funcionam-os-partidos-politicos.md:21`, `como-checar-noticia-politica.md:21`) e fontes oficiais. Não há perfil de candidato nem opinião. Sob as políticas do AdSense, isso não é violação.

**O que é risco:**

1. **Frescor.** Regras eleitorais, cláusula de desempenho, federações e prazos mudam. Data de 13/12/2026 sem rotina de revisão vira informação errada em pouco tempo. O próprio `pending-actions.md:63` reconhece que "o site não tem redação".
2. **Escopo sem dono editorial.** O site passa a cobrir política e saúde em um mês, mantido por um autor estudante e um responsável adulto. Ampliar escopo YMYL sem revisor é o caminho mais curto para "conteúdo de baixo valor" de novo.
3. **Eventos sensíveis.** Hoje não há. Se entrar pauta eleitoral em período de eleição, a exigência de exatidão e de neutralidade sobe muito.
4. **Receita, não política.** Conteúdo político tende a atrair menos anunciantes e RPM menor. Isso é decisão de produto, não violação.

---

## 7. Promessas x prática (risco de conteúdo enganoso)

| Promessa no site | Onde | Realidade | Gravidade |
|---|---|---|---|
| "Não usamos cookies de rastreamento nem ferramentas de analytics de terceiros" | `privacidade.astro:31-32` | GTM em 104/105 páginas; GA4 com pageview registrado (`pending-actions.md:47`) | **Alta** |
| "O site não tem ... formulários" | `privacidade.astro:30-31`; `en/privacidade.astro:40`; `es/privacidade.astro:40`; `perguntas-frequentes.astro:40` | 2 formulários ativos enviando dados a webhook externo | **Alta** |
| "Não fazemos chamadas a servidores externos" | `privacidade.astro:43-44` | GTM é chamada externa em toda página; EN/ES já corrigiram, PT não | **Alta** |
| "Revisão humana antes da publicação" | `politica-editorial.astro:48-51`; `sobre.astro:33` | `pending-actions.md:7` registra a revisão como pendente | **Média** |
| "Cada guia mostra a data de publicação e a data da última atualização" | `perguntas-frequentes.astro:24` | UI mostra só "Atualizado em" (`GuidePage.astro:96-99`); 4 guias PT sem `published` | **Média** |
| "Sua dica vai direto para o e-mail do projeto" | `dicas.astro:13` | Vai para um webhook do Make (EUA) e só depois ao e-mail | **Média** (não é falso, é incompleto) |
| "Confirmamos o recebimento" (denúncia) | `denunciar-conteudo.astro:96` | Não há resposta automática; a confirmação depende de resposta manual | **Baixa** |

Nenhuma dessas frases é má-fé. Todas são o tipo de frase que o site escreveu antes de o site mudar de forma — e que agora precisam ser sincronizadas. É o item de maior retorno por hora de trabalho.

---

## 8. Checklist de correção (ordem de impacto)

1. **[1 h] Corrigir a Política de Privacidade em PT** (`privacidade.astro:28-45`): formulários, campos, Make, transferência internacional, GTM/GA4, retenção, exclusão. Copiar a estrutura que já existe em `en/privacidade.astro:38-56`.
2. **[1 h] Corrigir FAQ** (`perguntas-frequentes.astro:24` e `:40`) e a promessa "Sua dica vai direto para o e-mail do projeto" em `dicas.astro:13`.
3. **[1 h] Resolver o par Wi-Fi**: escolher uma URL canônica, 301 na outra, atualizar `mapa-do-site`, `glossario` e links internos.
4. **[2–3 h] `noindex` nas 28 páginas EN/ES** (ou remover do build) até haver tradução humana; retirar do sitemap. Reverter o aviso "translated automatically" para páginas não indexáveis.
5. **[1 h] Corrigir `hreflang`**: só emitir alternate se `hasTranslation()` (`src/i18n/routes.ts:47`) for verdadeiro, nos 3 idiomas.
6. **[1–2 h] Refazer `/hot/`**: período real (4 dias) ou coletar 30 dias de verdade; trocar "Volume" por índice/faixa; sinalizar tópicos sem guia; decidir se a página deve ser indexável.
7. **[30 min] `noindex` em `/buscar/`** e retirar do sitemap.
8. **[30 min] Conferir `pub-` no `ads.txt`** contra o painel do AdSense e resolver a contradição do `pending-actions.md:34` × `:44`.
9. **[decisão] Revisão humana real dos guias**, com registro de quem revisou e quando — e então manter (ou retirar) a promessa da Política Editorial.
10. **[antes de ativar anúncios] CMP certificado + consentimento antes de qualquer tag**; só então `adsEnabled: true`, com `AdSlot` restrito ao fim do artigo (onde já está).

---

## 9. Riscos que exigem decisão do proprietário

1. **Titularidade da conta AdSense.** A regra oficial é 18+; menor de idade só com familiar/responsável titular (`answer/9724`). `pending-actions.md:18` deixa "confirmar que a conta está em nome do responsável adulto" como pendente. Se estiver no nome do autor menor, é risco de encerramento, não de conteúdo.
2. **Nome e dados do controlador.** `privacidade.astro:23-25` chama o controlador de "o responsável legal pelo projeto" sem nomeá-lo; `pending-actions.md:13-15` lista nome completo, cidade/UF e foro como pendentes. Documento legal sem controlador identificado enfraquece todo o resto.
3. **Manter EN/ES indexado ou não.** É a decisão de maior impacto na probabilidade de reaprovação. Recomendo `noindex` até tradução completa; se o objetivo é SEO internacional, o custo é tradução humana, não revisão de texto.
4. **Publicar o pilar de saúde agora.** CAR-T e IA em exames são YMYL. Publicar sem revisor de saúde, durante revisão do AdSense, aumenta o risco; esperar custa pouco.
5. **Domínio próprio.** O site está em `destrava-tech-rho.vercel.app`, que o próprio `astro.config.mjs` marca como provisório. Subdomínio gratuito não impede aprovação, mas identidade de marca e confiança melhoram com domínio próprio — decisão de custo (~R$ 40/ano), não técnica. Verificar na documentação oficial se o AdSense trata subdomínios gratuitos de forma diferente.
6. **CMP e tráfego da UE.** Se EN/ES continuarem públicos e houver tráfego europeu, será necessário consentimento para analytics **e** para anúncios. Hoje não há banner nenhum (0 páginas com `class="consent-bar"`). "Verificar na documentação oficial" quais exigências da EU User Consent Policy se aplicam.
7. **Webhook público do Make.** A URL está no HTML e o limite antiabuso é só no navegador (`dicas.astro:99-103`). Qualquer um pode postar. Se houver spam, o custo cai na conta do proprietário — e o formulário passa a ser vetor de dado pessoal de terceiros.

---

## 10. Hipóteses não confirmadas (o que ainda precisa de verificação)

| Hipótese | Como verificar |
|---|---|
| O GTM dispara GA4 em todas as páginas, não só na home | Abrir o contêiner `GTM-WLRH4RGN` no painel; conferir tags e triggers. `pending-actions.md:47` cita um pageview observado. |
| O `pub-1903855512494155` é o ID real da conta | Comparar com o painel do AdSense; conferir o status do `ads.txt`. |
| O autor é menor de idade e a conta está no nome dele | `pending-actions.md:18` e `ADR-002`; confirmar com o responsável. |
| O revisor do AdSense avaliou EN/ES | Não há como saber. Mas o aviso "translated automatically" está em 28 páginas indexáveis. |
| O conteúdo de ciência foi revisado por especialista | Não há registro em `docs/` nem no `changelog` de revisão por especialista. |
| A taxa de rejeição/qualidade perceptual é baixa | Só Search Console/GA4 respondem; não é inferível do código. |

---

## 11. Anexo — como reproduzir as contagens (somente leitura)

```powershell
# páginas e guias
(Get-ChildItem -Recurse dist -Filter *.html).Count            # 105
([xml](Get-Content dist/sitemap-0.xml -Raw)).urlset.url.Count  # 103
(Get-ChildItem dist/guias -Directory).Count                   # 46
(Get-ChildItem dist/en/guias -Directory).Count                # 14
(Get-ChildItem dist/es/guias -Directory).Count                # 14

# GTM e ausência de banner/anúncio
(Get-ChildItem -Recurse dist -Filter *.html |
  Where-Object { (Get-Content $_.FullName -Raw) -match 'googletagmanager' }).Count   # 104
(Get-ChildItem -Recurse dist -Filter *.html |
  Select-String -Pattern 'class="consent-bar"' -List).Count                          # 0
(Get-ChildItem -Recurse dist -Filter *.html |
  Select-String -Pattern 'adsbygoogle' -List).Count                                  # 0

# hreflang mortos (82 em 41 páginas)
# comparar cada hreflang="en|es" do HTML com a existência de dist/<caminho>/index.html
```

**Arquivos centrais citados:** `src/layouts/Base.astro`, `src/components/{GuidePage,ConsentBar,AdSlot,TranslationNotice,LanguageSelect}.astro`, `src/pages/{privacidade,dicas,denunciar-conteudo,perguntas-frequentes,politica-editorial,sobre,hot,buscar,mapa-do-site}.astro`, `src/i18n/{pt,en,es}.ts`, `src/i18n/routes.ts`, `src/site.config.ts`, `src/content/data/topicos-30dias.json`, `docs/pending-actions.md`.

---

# Aplicado nesta rodada (2026-12-13)

| Achado | O que foi feito | Evidência |
|---|---|---|
| ALTA — Privacidade PT contrária ao site | Página reescrita: formulários, webhook do Make, Gmail, GTM/GA4, transferência internacional, retenção, armazenamento local. EN/ES alinhados. | `dist/privacidade/` contém “Make”, “GTM-WLRH4RGN” e seção de armazenamento |
| ALTA — 28 traduções resumidas | `noindex, follow` automático (menos de 700 palavras ou menos de 60% do PT) e exclusão do sitemap | sitemap 103 → 75 URLs; `dist/en/guias/golpe-do-pix.../` com `noindex` |
| MÉDIA — guias duplicados de Wi-Fi | Campo `canonical` no schema; o guia antigo aponta para o principal | `dist/guias/wifi-publico-seguro/` canonical → `wifi-publico-como-proteger-seus-dados` |
| MÉDIA — HOT prometia 30 dias com janela de 4 | Texto passou a citar o período coletado e avisa que a janela pode ser menor | título, lead, tabela e seção “como esta lista é feita” |
| MÉDIA — 82 hreflang mortos | Só emite hreflang para idioma cujo caminho existe de fato | `/dicas/` passou de 4 para 2 links |
| Baixa — ads.txt com “valor de previsão” | Documento corrigido: `pub-1903855512494155` é o publisher real da conta | `docs/pending-actions.md` |

## Atualização 14/12/2026

- **Guias de Wi-Fi fundidos** (item 1 acima): conteúdo único incorporado ao principal; o antigo saiu do conteúdo e virou redirect 308 em `vercel.json`.
- **GTM condicionado ao consentimento** (item 3 acima): sem aceite, nenhum script do Google é carregado; o banner agora aparece para todo visitante e cobre também os anúncios futuros.
- **Dados legais preenchidos** (Privacidade e Termos, PT/EN/ES).

## Continua pendente (decisão do proprietário)

1. **Guias de saúde no pilar de ciência**: CAR-T e IA em exames têm ressalva de que não são orientação médica. Se quiser reforço, o próximo passo é revisão por profissional de saúde antes de divulgar.
2. **Revisão jurídica** dos Termos e da Privacidade por advogado — o texto é honesto, não é parecer.
3. **ads.txt “Não encontrado” no AdSense**: o arquivo responde 200 com a linha correta; falta apenas o rastreio periódico do Google.
