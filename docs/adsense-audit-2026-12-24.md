# Auditoria AdSense — 24/12/2026 (2ª reprovação por "Conteúdo de baixo valor")

## 1. O que o painel do AdSense mostra (lido no navegador, perfil Destrava Tech)

- Site `destrava-tech-rho.vercel.app`: **Requer atenção — Conteúdo de baixo valor**
- **Última atualização: 22 de dez. de 2026, 08:57 (GMT-3)**
- **ads.txt: Autorizado** (o problema anterior de "Não encontrado" está resolvido)
- "Seu site não está pronto para exibir anúncios"
- Bloco "Encontramos violações da política":
  - Título: **Conteúdo de baixo valor**
  - Texto: *"Para manter um ecossistema de publicidade saudável e confiável, nossos parceiros precisam atender a padrões claros de qualidade e operação. Para se qualificar para a veiculação de anúncios, os sites precisam oferecer um valor único substancial, estabelecer uma presença consistente na web e mostrar um nível de interesse do usuário que apoie uma parceria de publicidade comercial. Antes de reenviar o site, verifique se ele: oferece informações, ferramentas ou serviços autênticos e de alta qualidade; exibe curadoria e manutenção estrutural contínuas; gera e mantém o interesse genuíno do usuário."*
  - Links de referência: "Conteúdo do Google AdSense e experiência do usuário", "Políticas do Google contra spam: conteúdo superficial", "Políticas contra spam relacionadas à Pesquisa Google na web"
- Controles: caixa "Confirmo que corrija os problemas" + botão **Pedir revisão** (não clicado).

## 2. Estado técnico atual (verificado em 24/12)

| Item | Estado |
|---|---|
| Build | 102 páginas (`npm run build` OK) |
| Páginas indexáveis | 74 (28 com `noindex` — 14 guias EN + 14 guias ES resumidos) |
| Sitemap | 74 URLs, sem erros/avisos, último download 23/12 |
| ads.txt | `Autorizado` no painel; 200 `text/plain` com a linha correta |
| Search Console — inspeção por URL | `/`, `/guias/`, guia Pix, `/hot/`, `/sobre/`, `/perguntas-frequentes/`, guia CAR-T, guia partidos → **Submitted and indexed** (crawls de 14 a 22/12); `/buscar/` → *Discovered – currently not indexed* |
| Desempenho orgânico (24/11–23/12) | **1.190 impressões, 1 clique**; últimos 7 dias: 348 impressões, 0 cliques |
| Técnico | canonical, hreflang, consentimento (GTM só com aceite), acessibilidade (axe 0) e privacidade corrigidos em 13–14/12 |

## 3. Achados que ainda puxam para "baixo valor"

### A. Cópia viva do site em outro domínio (alto)
- `https://interface-motion.vercel.app/` está no ar com uma **versão antiga completa do Destrava Tech** (projeto Vercel `slydtx/interface-motion`, atualizado em 26/11/2026).
- Tem 60 URLs no sitemap próprio, robots próprio e páginas de guia semelhantes; as páginas têm `canonical` apontando para `destrava-tech-rho.vercel.app` (o que atenua), mas o site inteiro existe em duplicidade pública e acessível.
- É o candidato mais objetivo a "conteúdo replicado"/falta de originalidade percebida, além de dividir qualquer sinal de marca.

### B. Espelhos EN/ES ainda indexáveis e finos (alto)
- 28 guias traduzidos já estão `noindex`, mas **14 páginas estáticas EN/ES seguem indexáveis e no sitemap**, com 89–727 palavras (ex.: `/en/contato/` 94, `/es/contato/` 89, `/en/sobre/` 253, `/en/termos/` 253, `/en/privacidade/` 726, `/en/` 512, `/es/` 517).
- São traduções automáticas do mesmo conteúdo PT — três versões da mesma página, duas delas curtas.

### C. Página de busca indexável e fina (médio)
- `/buscar/` tem **31 palavras** de texto próprio, está indexável e no sitemap (hoje "Descoberta – não indexada").

### D. Perfil editorial / confiança (alto para "valor único substancial")
- 48 guias PT, ~46 publicados em duas levas (03/12 e 13/12), com estrutura muito parecida (introdução, seções, tabela, checklist, FAQ). O próprio site declara uso de IA para organizar ideias e revisar linguagem.
- Autor: estudante de tecnologia, sem credenciais ou experiência demonstrada nas áreas de saúde e política adicionadas em 13/12 (CAR-T, IA em exames, lei, partidos, checagem).
- Não há evidência de primeira mão (capturas próprias, versões testadas, dados próprios) na maioria dos guias; o valor percebido é de conteúdo genérico de IA.

### E. Presença e interesse do usuário (alto — citado na própria mensagem)
- Domínio gratuito `*.vercel.app`, no ar há ~1 mês, **1 clique orgânico em 29 dias**. A política fala explicitamente em "presença consistente na web" e "interesse do usuário que apoie uma parceria de publicidade comercial".
- Não há backlinks, marca consolidada nem volume de busca.

### F. Domínio emprestado (médio)
- `vercel.app` é domínio de terceiro; para revisão humana, transmite menos confiança do que domínio próprio (e já causou o episódio do ads.txt).

## 4. Diagnóstico

A reprovação não é por um erro pontual de política (não há conteúdo adulto, perigoso, enganoso ou scraping; o técnico está limpo e o ads.txt está autorizado). É uma avaliação de **valor percebido**: site novo, sem tráfego, com grande volume de conteúdo assistido por IA, traduções automáticas, cópia antiga viva em outro domínio e temas fora do núcleo (saúde/política) sem autoridade. A mensagem do AdSense pede exatamente: valor único substancial, presença consistente e interesse do usuário.

**O que não vai resolver:** publicar mais guias em série, mexer em cores/layout, ou clicar "Pedir revisão" sem mudanças — a 2ª reprovação veio depois das correções de 13–14/12.

## 5. Plano de melhor ação (priorizado)

### P0 — Limpeza técnica/editorial (esta semana; baixo esforço)
1. **Eliminar a cópia duplicada**: apagar o projeto Vercel `slydtx/interface-motion` (ação irreversível; backup: é a versão 0.2.0 do próprio repo) ou, no mínimo, redirecionar `interface-motion.vercel.app` para `destrava-tech-rho.vercel.app`. Sem isso, o Google/AdSense podem ver dois sites iguais.
2. **`noindex, follow` em todas as páginas EN/ES** (incluindo home, contato, sobre, termos, privacidade, autor, lista de guias) e retirar do sitemap — os guias traduzidos já estão noindex. O seletor de idioma continua funcionando; o site passa a ser avaliado pelo conteúdo original em PT (≈60 URLs).
3. **`noindex` em `/buscar/`** e retirada do sitemap. São 31 palavras de conteúdo próprio.
4. Reenviar sitemap (≈45–60 URLs) ao Search Console.

### P1 — Conteúdo e confiança (2–4 semanas; o que realmente muda a avaliação)
1. **Parar de escalar volume.** Não publicar novos guias genéricos por enquanto.
2. **Revisar os 10–15 guias mais importantes** com evidência de primeira mão: versão exata do sistema/app, data do teste, captura própria de tela quando ajudarem, "o que mudou desde a última revisão", e uma seção curta "como este guia foi verificado".
3. **Página do autor com identidade e método**: quem é, cidade, o que estuda, como testa, o que não sabe, contato. Sem inventar credenciais.
4. **Foco temático**: concentrar em 2–3 pilares de tecnologia (ex.: golpes/segurança digital + WhatsApp/Android); pausar ou retirar do índice os pilares de Política e Ciência (saúde/política exigem autoridade que o site ainda não tem e aumentam o risco de leitura como "conteúdo genérico").
5. **Reduzir a "cara de IA"**: eliminar estruturas repetidas idênticas (mesma tabela/checklist/FAQ em todos), escrever com exemplos concretos e opinião de quem testou. Manter a transparência sobre IA na Política Editorial.

### P2 — Presença e tráfego (1–3 meses; pré-requisito real)
1. Continuar no Search Console: atacar consultas onde o site já aparece entre a posição 10 e 90 (ex.: "como funciona o github", "desfazer último commit", "gemini ou meta ai"), com títulos/descrições e conteúdo que respondam melhor.
2. Construir alguns backlinks reais: respostas em fóruns/comunidades, perfis de autor, menções de projetos.
3. Considerar **domínio próprio** (~R$40/ano, ex.: `destravatech.com.br`) — decisão e compra são suas; aumenta confiança e resolve a dependência de `vercel.app`.
4. Metas realistas para reavaliar: 4–8 semanas estáveis, de preferência com dezenas de cliques orgânicos/mês e a maior parte das páginas aparecendo em consultas.

### P3 — Quando pedir revisão
- Somente depois de P0 + P1 concluídos e com P2 em andamento (tráfego começando a aparecer).
- Marcar "Confirmo que corrigi os problemas" e clicar "Pedir revisão"; não reenviar em intervalo curto.

## 6. Expectativa honesta

- A aprovação **não é garantida**. Sites novos com pouco tráfego costumam precisar de meses de presença e conteúdo original para passar.
- A via mais rápida é **melhorar o que existe** (P0+P1) e **ganhar tração orgânica** (P2), não adicionar mais páginas.
- Se após 2–3 meses de tráfego real o AdSense continuar recusando, reavaliar o modelo de monetização (ex.: afiliados/doação) em vez de reenviar repetidamente.
