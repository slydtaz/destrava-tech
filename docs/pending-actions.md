# Ações pendentes — quem faz o quê

Atualizado: 2026-11-24

## Você (proprietário) — antes de enviar ao AdSense

1. **PENDENTE — Ler e revisar os 14 guias** (em `src/content/guias/`; 4 novos: celular no exterior, IA para traduzir, Wi-Fi público e falso suporte no WhatsApp). Corrigir o que não bater com sua experiência real. O Google valoriza conteúdo útil e original — sua revisão é o que garante isso. A versão PT prevalece; EN/ES são traduções automáticas com aviso visível.
2. **PENDENTE — Decidir o nome definitivo do site** ("Destrava Tech" é nome de trabalho).
3. ~~Escolher a hospedagem gratuita e autorizar a publicação~~ ✅ **FEITO (2026-11-23, rodada anterior):** publicado na Vercel → https://destrava-tech-rho.vercel.app

## Responsável adulto (pai/mãe/responsável) — obrigatório para AdSense

4. **Dados legais do responsável adulto**: ✅ **e-mail de contato informado e publicado** (`macedoartur1250@gmail.com`, em Contato, Sobre, Privacidade e `site.config.ts`). Ainda faltam, e não foram inventados:
   - **PENDENTE — nome completo do responsável adulto** (para Sobre, Privacidade e Termos);
   - **PENDENTE — cidade/UF do responsável** (para a Privacidade);
   - **PENDENTE — foro competente** (para o item 6 dos Termos de Uso).
5. **PENDENTE — Revisar os documentos legais** (Privacidade e Termos são rascunhos honestos, não parecer jurídico). A revisão humana ainda não foi feita.
6. **Conta Google AdSense**: ✅ conta já criada pelo proprietário. **PENDENTE — confirmar que a conta está em nome do responsável adulto** (18+ é regra oficial) e com dados reais. Nunca usar dados falsos ou de terceiros.
7. **PENDENTE — Enviar o site para revisão do AdSense** depois de publicado (a aprovação NÃO é garantida e pode levar dias/semanas; rejeição por "conteúdo de baixo valor" é comum em sites novos — o caminho é melhorar conteúdo e tentar de novo).
8. **PENDENTE — Configurar o Search Console** (grátis) com a conta Google do responsável, para acompanhar como o site aparece no Google.

## Agente — depois das aprovações acima

9. ~~Publicar na hospedagem escolhida~~ ✅ **FEITO (rodada anterior):** Vercel, projeto `slydtx/destrava-tech`, verificado no ar (artigo/sitemap/robots/404/canonical OK).
10. Quando a conta AdSense for aprovada: receber o código do publisher (`ca-pub-...`), configurar `ads.txt`, ativar `SITE.adsEnabled`, integrar o código de anúncio **atrás do banner de consentimento LGPD** e atualizar a Política de Privacidade com a lista de cookies.
11. Atualizar `portfolio-registry.json` e configurar monitoramento conforme a escolha do proprietário na Central de Gerenciamento.

## Publicação desta rodada

12. ~~Autorização explícita e separada do proprietário antes de publicar a expansão 0.2.0~~ ✅ **FEITO (2026-11-23):** confirmada após o QA aprovado; deploy `dpl_EvtJP37VmYnSphswh29iAet7AFsD` no projeto `slydtx/destrava-tech`, aliasado a https://destrava-tech-rho.vercel.app. Nenhum push ou merge.

13. ~~Validar no ar a verificação do Google e o sitemap~~ ✅ **FEITO (2026-11-23):** `/googlee2e464378dc22f96.html` 200 com a linha exata; `/sitemap-index.xml` 200; `/sitemap-0.xml` 200 com 60 URLs e 180 alternates `pt-BR`/`en`/`es`; `robots.txt`, `ads.txt`, home PT/EN/ES e guia 200; 404 personalizado retornado para caminho inexistente.

14. **PENDENTE — AdSense:** a conta já foi configurada e a revisão solicitada pelo proprietário (2026-11-23); falta a decisão do Google. Depois da aprovação, substituir em `public/ads.txt` o `pub-1903855512494155` (publisher real da conta, conforme o painel do AdSense em 10/12) pelo `pub-...` real da conta aprovada e só então ativar `SITE.adsEnabled`. Atualmente `false` — o site segue sem anúncios.

16. **PENDENTE — Search Console:** a verificação de propriedade já foi feita pelo proprietário, mas ela apenas prova posse; **não** coloca o site na busca. ✅ **FEITO (2026-11-23):** (a) o Google leu `sitemap-index.xml` e confirmou as **60 páginas** — não é preciso reenviar; o aspecto de "HTML puro" era apenas XML cru no navegador. **Faltam:** (b) *Inspecionar qualquer URL* → home → *Solicitar indexação*; (c) aguardar dias/semanas. Métodos extras de verificação (tag HTML, Analytics, Tag Manager, DNS) são apenas reserva de posse, não etapa de indexação. Até 2026-11-23 a URL canônica `-rho` não aparecia nos resultados de busca consultados; existe outro projeto com nome parecido em `destrava-tech.vercel.app`.

15. **PENDENTE (limpeza — requer sua confirmação) — excluir o projeto Vercel `slydtx/interface-motion`.** O CLI criou esse projeto por engano no primeiro deploy porque o worktree ainda não estava vinculado ao `destrava-tech`; ele contém apenas uma cópia da versão 0.2.0 e não afeta o site no ar. A exclusão é irreversível e o próprio CLI exige aprovação humana (`vercel project rm interface-motion --confirm-name interface-motion`). Se preferir, deixe o projeto lá.

## Rodada 0.2.4 (2026-11-24 — publicada)

Deploy `dpl_87AdpEZevrEvdkRBpT7SNfhaPApD`, production, alias inalterado, publicado com autorização explícita; validação no ar em `docs/qa-report.md`. Nenhum push ou merge.

17. ✅ **FEITO (2026-11-24) — login do Google no MCP Search Console:** o proprietário concluiu `npx search-console-mcp setup`; `search-console-mcp diagnostics` agora reporta Google (`macedoartur1250@gmail.com`, 1 site), AdSense (`pub-1903855512494155`) e GA4 (propriedade `565763914`) conectados. **Atenção:** o pacote guarda o config em cache na memória, então o processo do MCP iniciado antes do setup continuava dizendo `No google accounts found`. É obrigatório **reiniciar o OpenCode** depois do setup; a skill `service-hub-connector` 0.1.0-alpha.3 registra isso. As ferramentas ficam somente leitura por padrão: `sitemaps_submit`, `sitemaps_delete`, `sites_manage`, `accounts_manage` e `indexing_submit` exigem autorização explícita de escrita.
20. **INFORMAÇÃO — leitura real feita pelo CLI do MCP (2026-11-24):** propriedade `https://destrava-tech-rho.vercel.app/` como `siteOwner`; home com `verdict PASS`, “Submitted and indexed”, canonical igual à URL, rastreio em 23/11, sitemap reconhecido e busca mobile; `sitemap-index.xml` sem erros/avisos, 60 URLs submetidas e última leitura em 24/11 00:23 UTC (antes da 0.2.4 — por isso “indexed: 0” no índice é dado antigo); sem dados de consultas nos últimos 7 dias; Bing não conectado. Nenhum segredo foi exibido ou enviado ao chat.
18. **INFORMAÇÃO — XSLT no Chrome:** o Chrome 158 (17/11/2026) desativou XSLT no Stable. Os XML do sitemap continuam legíveis e o Google lê o conteúdo cru; a folha `/sitemap.xsl` só é aplicada em navegadores que ainda suportam XSLT (Firefox/Safari). Se a aparência no Chrome for importante, é preciso escolher outra abordagem — não feita nesta rodada porque o desenho aprovado exclui nova rota e pacote.
19. **NOVO — decisão do proprietário sobre analytics/consentimento:** ao conferir o ar após a 0.2.4, o contêiner `GTM-WLRH4RGN` da conta do proprietário disparou um `page_view` do GA4 (`G-FJN8PJVT8Y`) para `google-analytics.com`. O código do site apenas carrega o GTM, como autorizado; a tag veio da configuração do contêiner. O banner LGPD continua desligado porque `SITE.adsEnabled` é `false`. Se esse evento de analytics deve exigir consentimento, a decisão e a configuração do contêiner/banner são do responsável adulto — não afirmar conformidade sem essa decisão.

## Rodada 0.4.0 (2026-12-10 - publicada)

Deploy automático pela integração Git da Vercel após push na `main` (commits `6774b45`, `06eaaa2`, `7d0ad94`, `bf83739`). Produção servindo o CSS novo (`_id_.CMRG81h4.css`), 10 rotas conferidas com 200, axe-core 0 violações.

21. ✅ **FEITO (2026-12-10) - sitemap reenviado ao Search Console:** `sitemap-index.xml` aceito, `lastDownloaded` 2026-12-10 16:49 UTC, 0 erros/avisos.
22. **INFORMAÇÃO - /hot/ ainda desconhecida pelo Google:** `URL is unknown to Google`. A URL está no sitemap e no menu de todas as páginas, então tende a ser descoberta; não é possível forçar pelo painel porque a propriedade pertence ao service account do MCP e `destravatech.suporte@gmail.com` não tem acesso. Indexing API segue desativada no projeto 347626597503 (e, por regra do Google, só atende JobPosting/BroadcastEvent).
23. **INFORMAÇÃO - AdSense (10/dez 17:00 GMT-3):** site em **“Preparando”** (em análise), `ads.txt` marcado **“Não encontrado”** apesar de o arquivo responder 200 com `google.com, pub-1903855512494155, DIRECT, f08c47fec0942fa0` e `Content-Type: text/plain`. O rastreio do ads.txt é periódico; nenhuma correção possível do nosso lado. Aviso pendente é só sobre a Ucrânia; pagamentos US$ 0,00.
24. ✅ **FEITO (2026-12-10) - segredo OAuth do Gmail rotacionado:** cliente `Destrava Tech Mail CLI` (projeto `destrava-tech`, conta macedoartur1250@gmail.com). O secret antigo (8/dez, o que havia vazado) foi **desativado e excluído**; o novo (10/dez) está em `C:\Users\MARY\.gmail-mcp\oauth-keys.json` e foi validado pelo endpoint `oauth2.googleapis.com/token` (refresh OK) e por `list_labels`/`search_emails` das duas contas (`destrava`, `pessoal`). Cópia de backup com o secret antigo foi apagada.
25. **PENDENTE - apagar `C:\Users\MARY\Downloads\importante\client_secret_2_...json`:** contém o secret ativo em pasta não criptografada. O mesmo valor já está em `oauth-keys.json`; o arquivo baixado pode ser removido.

26. **INFORMAÇÃO - reenviar o site ao AdSense não força recrawl do ads.txt (10/dez):** a página do site mostra **“Preparando”**, com as etapas “Verifique a propriedade do site” e **“Revisão solicitada”** já concluídas. Não existe botão de recrawl do ads.txt na interface. Excluir e cadastrar de novo **reinicia a análise** e joga fora a posição na fila — por isso **não foi feito**. O ads.txt está correto no ar (`200`, `text/plain`, `google.com, pub-1903855512494155, DIRECT, f08c47fec0942fa0`); falta apenas o rastreio periódico do Google.
27. ✅ **FEITO (2026-12-10) - aviso de bloqueador de anúncios:** componente `AdblockNotice.astro` com detecção local (isca no DOM), sem script externo, sem rede. Só entra no HTML com `SITE.adsEnabled = true`; hoje `false`, então o build não leva markup nem script. Cartão fixo, `role="status"`, botão de 44 px, contraste 10,4:1 / 6,9:1, dispensa persistida em `localStorage` com `try/catch`. Testado com bloqueador simulado, teclado e 320 px.
28. ✅ **FEITO (2026-12-10) - datas com fuso fixo:** `mapa-do-site` e busca usam `timeZone: 'UTC'`; `/hot/` usa `T12:00:00Z`. Antes, data de frontmatter em UTC meia-noite aparecia um dia antes em UTC-3.

29. **DECISÃO EDITORIAL (2026-12-13) - pilar “Política e cidadania”:** foram publicados 4 guias sobre partidos, tramitação de lei, consulta de voto e checagem de notícia, todos com fonte oficial. **Não** foram publicados perfis de Lula, Bolsonaro, partidos específicos ou candidatos: exigiria apuração contínua, envelhece rápido e vira opinião. Se o proprietário quiser esse tipo de conteúdo, precisa definir responsável editorial e rotina de revisão — o site não tem redação. O pilar inteiro se declara apartidário em cada guia.

30. ✅ **FEITO (2026-12-13) - pilar “Ciência e descobertas”:** 4 guias com fonte primária (NIOZ, PLOS ONE, NCI, JAMA, RSNA, pv magazine, Nature Reviews) e seção “o que é boato”. Dois tratam de saúde e declaram que não são orientação médica.
31. ✅ **FEITO (2026-12-13) - traduções resumidas fora do índice:** 28 guias EN/ES com menos de 700 palavras ou menos de 60% do PT recebem `noindex, follow` e saem do sitemap (103 → 75 URLs). O motivo é objetivo: 336 palavras repetindo um guia de 1.109 é o exemplo clássico de conteúdo de baixo valor.
32. **PENDENTE - decisões do proprietário (auditoria AdSense):** (a) fundir os dois guias de Wi-Fi — hoje o antigo só tem canonical; (b) decidir se o GTM/GA4 deve esperar consentimento (hoje mede sem banner); (c) se quiser publiar conteúdo de saúde com mais segurança, revisão por profissional antes de divulgar; (d) revisar os Termos com o responsável adulto (nome, cidade/UF e foro continuam pendentes desde novembro).

## Rodada 0.4.5 (2026-12-14 - publicada)

33. ✅ **FEITO (2026-12-14) - dados legais preenchidos:** responsável {Artur Fernandes Macêdo Vinhas}, {Saubara/BA}, aplicado em Privacidade (PT/EN/ES), Termos (PT/EN/ES, com foro da Comarca de Saubara/BA e ressalva do foro do consumidor) e `SITE.legal`. Datas atualizadas para 14/12/2026.
34. ✅ **FEITO (2026-12-14) - guias de Wi-Fi fundidos:** o conteúdo único do antigo `wifi-publico-seguro` (riscos, viagem/hotel, FAQ) foi incorporado ao guia principal, que passou a 1.735 palavras. O antigo foi removido do conteúdo e recebe redirecionamento 308 via `vercel.json`. O campo `canonical` do schema continua disponível para futuros casos.
35. ✅ **FEITO (2026-12-14) - GTM condicionado ao consentimento:** o Google Tag Manager não é mais carregado no `<head>`. O banner de cookies aparece para todo visitante; só o "Aceitar" injeta o GTM (e, no futuro, os anúncios). "Recusar" grava a escolha e nenhum script do Google é carregado. Testado: recusar → 0 scripts do Google; aceitar → GTM carregado; visita seguinte com aceite → carrega sozinho, sem banner. A política de privacidade foi ajustada nos três idiomas.
36. **PENDENTE - decisões do proprietário:** (a) revisão dos guias de saúde (CAR-T, IA em exames) por profissional, se quiser reforço; (b) revisão jurídica dos Termos/Privacidade por advogado (o texto é honesto, não é parecer); (c) `ads.txt` segue "Não encontrado" no painel do AdSense, sem correção possível do nosso lado.

37. **REVISÃO ads.txt (2026-12-19):** servidor conferido e correto — `https://destrava-tech-rho.vercel.app/ads.txt` responde **200**, `Content-Type: text/plain; charset=utf-8`, corpo exato `google.com, pub-1903855512494155, DIRECT, f08c47fec0942fa0`, sem BOM (60 bytes com LF final); `http://` faz **1 redirect** (308) e entrega 200; `robots.txt` não bloqueia; mesmo retorno para UAs `AdsBot-Google`, `Google-AdsBot`, `Googlebot`. O status "Não encontrado" do AdSense é da **última varredura** (coluna Atualizado em 9/dez 17:00), não do estado atual do arquivo. Segundo a ajuda oficial, o status pode levar dias e até ~1 mês em site com poucas requisições de anúncio; o Site → **Verificar atualizações** ("Check for updates") força nova checagem. Não apagar nem editar o arquivo (muda o tempo de revisão). Observação estrutural: o domínio é um subdomínio gratuito `*.vercel.app`; se após novo rastreio continuar "Não encontrado", o caminho definitivo é domínio próprio. Pendente: clicar "Verificar atualizações" (exige o perfil Brave com login no AdSense conectado).

## Rodada 0.4.6 (2026-12-24 - publicado)

38. ✅ **FEITO (2026-12-24) - cópia duplicada removida:** `vercel project delete interface-motion --confirm-name interface-motion --scope slydtx`; `interface-motion.vercel.app` agora dá 404.
39. ✅ **FEITO (2026-12-24) - política de indexação:** `src/lib/indexing.mjs` centraliza o noindex. Saíram do índice e do sitemap (74 → 51 URLs): todas as 28 páginas EN/ES (incluindo home, contato, sobre, termos, privacidade, autor, lista) + `/buscar/` + os 8 guias de Política e Ciência (pilares pausados, também removidos das listagens). `hreflang` agora só PT.
40. ✅ **FEITO (2026-12-24) - confiança/SEO:** caixa “Como este guia foi feito” em todos os guias; página do autor com cidade e “O que não faço”; títulos/descrições de 5 guias ajustados para consultas já vistas no Search Console.
41. **PENDENTE - tráfego:** 29 dias até 23/12: 1.190 impressões, 1 clique. AdSense pede “presença consistente na web” e “interesse do usuário”: continuar publicando pouco e melhor, ganhar links/menções e só então reenviar. Domínio próprio ficou fora por decisão do proprietário (“menos o domínio próprio”).
42. **PENDENTE - reenvio ao AdSense:** só depois de novas melhorias de conteúdo e algumas semanas de tráfego; a caixa “Confirmo que corrija os problemas” + “Pedir revisão” não foram acionadas.

## Rodada 0.4.7 (2026-12-24 - publicada)

43. ✅ **FEITO (2026-12-24) - ferramenta “Gerador de senha”:** `/ferramentas/gerador-de-senha/`, gerada no navegador com `crypto.getRandomValues` (sorteio sem viés), 8–64 caracteres, 4 conjuntos, medidor de entropia, copiar, fallback sem JS; no rodapé, no mapa do site e linkada em 3 guias de segurança. Testada no navegador; axe 0.
44. ✅ **FEITO (2026-12-24) - RSS e IndexNow:** `/rss.xml` (30 guias) com `<link rel="alternate">` no `<head>`; arquivo-chave IndexNow na raiz (`/dfd4cada85920b007884fee999cbaf41.txt`) e envio das 52 URLs do sitemap para Bing/Yandex (HTTP 202).
45. ✅ **FEITO (2026-12-24) - link quebrado no glossário:** duas referências ao antigo `/guias/wifi-publico-seguro/` atualizadas para o guia unificado.
46. **PENDENTE - tráfego e reenvio:** monitorar Search Console/Bing nas próximas semanas; quando houver cliques orgânicos consistentes, reenviar ao AdSense (não clicado ainda). Domínio próprio segue fora por decisão do proprietário.

## Custos


- Hoje: **R$ 0** (hospedagem gratuita, sem domínio próprio).
- Futuro opcional: domínio .com.br ~R$ 40/ano (compra é ação do responsável).
- AdSense: gratuito; paga a partir de US$ 100 acumulados (regra do Google, verificar valor atual na conta).

## Expectativas honestas

- Site novo começa com ~zero visitas; SEO leva meses. Receita inicial tende a zero.
- Nenhum ganho é prometido; estimativas de RPM de terceiros estão no evidence-ledger com confiança baixa.

## Rodada ChatGPT (2026-12-24 - automacao)

47. ? **FEITO - conta ChatGPT:** criada via Google OAuth (destravatech.suporte@gmail.com), nome "Destrava Tech", plano gratuito.
48. ? **FEITO - plugins ChatGPT:** Vercel conectado; Gmail conectado (destravatech.suporte@gmail.com, escopo ler/escrever/enviar). GitHub pendente de login (aba aberta no Brave; GitHub nao esta vinculado ao Google destravatech.suporte).
49. ? **FEITO - projetos com regras:** "Automacao do site Destrava Tech" (fluxo criar/atualizar guia + checklist build/links/axe/diff + regras do que NAO fazer: AdSense/adsEnabled/dominio/GTM/noindex/libs/apagar conteudo/segredos) e "Suporte por e-mail Destrava Tech" (classificacao de e-mails, respostas, seguranca contra phishing, rascunho com aprovacao humana).
50. **PENDENTE - GitHub:** usuario precisa fazer login no GitHub na aba aberta e autorizar o ChatGPT Codex Connector; depois testar os dois projetos e, se o plano permitir, ativar Tarefas agendadas.
51. ? **FEITO - tarefas agendadas no ChatGPT:** "Suporte por e-mail Destrava Tech" (diaria, 09:00 BRT) e "Automacao do site Destrava Tech" (semanal, segunda 09:00 BRT), com instrucoes completas e regras; teste "Executar agora" disparado na de e-mail (primeira execucao em andamento).
52. **PENDENTE - GitHub e primeira execucao:** conectar plugin GitHub (login do usuario) e conferir o resultado da primeira execucao da tarefa de e-mail.
53. ? **FEITO - testes das tarefas agendadas (24/12):** e-mail rodou e criou rascunho real no Gmail sem enviar; site rodou e nao publicou (GitHub sem acesso operacional), apontou melhoria no guia GitHub Pages.
54. **PENDENTE - GitHub:** conectar plugin GitHub (aba de login aberta no Brave); depois rodar novamente a tarefa do site para publicar de verdade.

## Validacao real da automacao ChatGPT (2026-12-24)
55. ? **FEITO - PR #2 publicado pela automacao do site:** a tarefa agendada criou branch editorial/github-pages-caminhos-relativos, editou src/content/guias/pt/github-pages-publicar-site.md (+39/-2: secao de caminhos relativos ./ ../ /, 2 fontes oficiais MDN/GitHub Docs, updated 2026-12-24), abriu PR #2, Validate passou e o squash merge foi feito; producao confirma a secao nova (HTTP 200). Instrucoes ajustadas para a tarefa aguardar o Validate e fazer o merge sozinha nas proximas execucoes. PR #1 (interface-motion) segue aberta e fora de escopo.
