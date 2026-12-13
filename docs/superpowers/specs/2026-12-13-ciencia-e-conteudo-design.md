# Desenho: pilar de ciência + conteúdo em páginas finas + auditoria AdSense

Data: 2026-12-13
Status: aprovado — revisado pelo agente principal em 2026-12-13

## Intenção

1. Publicar páginas novas sobre descobertas científicas de interesse público ("assuntos bombando"), sem virar site de notícia e sem manchete sensacionalista.
2. Aumentar o conteúdo real das páginas que hoje são finas, porque "conteúdo de baixo valor" é a reprovação atual do AdSense.
3. Auditar todas as páginas contra as políticas do AdSense e saber o que mudar e por quê.

## Não objetivos

- Não publicar notícia diária.
- Não afirmar cura, tratamento ou eficácia médica sem fonte primária e sem ressalva.
- Não encher página com texto genérico só para atingir contagem de palavras.
- Não mudar identidade visual, stack, privacidade ou `adsEnabled` (segue `false`).

## Abordagem escolhida

**Evergreen com carimbo de atualização.** Cada página de ciência parte de um achado verificado, cita fonte primária ou institucional, informa a data e inclui "o que o estudo não provou". Alternativas descartadas: notícia do dia (morre em 48h e envelhece errado) e só evergreen sem data (perde credibilidade quando a pesquisa avança).

## Partes

### A. Pilar "Ciência e descobertas" (4 páginas, PT, 1.100+ palavras)

1. Fungos que comem plástico e fungos que toleram radiação.
2. Imunoterapia CAR-T: o que já é tratamento aprovado e o que ainda é pesquisa.
3. IA que lê exames de imagem: onde ajuda, onde erra.
4. Energia solar e baterias: o que mudou de verdade nos últimos anos.

Cada página: fontes oficiais, seção "o que é boato", checklist de checagem, FAQ. Ilustração SVG própria.

### B. Conteúdo em páginas finas (subagente 1)

Sobre, Contato, Dicas, Perguntas frequentes e HOT ganham conteúdo útil (expectativas, exemplos, método, limitações). Páginas legais (Privacidade, Termos) não entram nesta rodada: ampliar texto jurídico sem base aumenta risco, não valor.

### C. Auditoria AdSense (subagente 2, somente leitura)

Relatório página por página com risco, política aplicável, o que mudar e prioridade. Sem editar o site.

## Restrições

- Nada de dado inventado, credencial falsa, promessa de prazo ou estatística sem fonte.
- Todo texto novo em PT-BR simples, no tom do site.
- Acessibilidade preservada: hierarquia de títulos, contraste, foco, 44 px, `prefers-reduced-motion`.
- `git commit` e deploy só depois de build + auditoria + axe.

## Riscos

- Conteúdo científico envelhece: mitigado por data e seção de incerteza.
- Subagentes podem alucinar fato: todo diff é revisado pelo agente principal antes do commit.
- Conteúdo político + ciência pode atrair revisão mais dura do AdSense: registrado como risco aceito pelo proprietário.

## Verificação

- `npm run build` sem erro, 100+ páginas.
- Auditoria estática de links/meta/âncoras com 0 problemas.
- axe-core 0 violações nas páginas novas e alteradas.
- 320/768/1024/1440 px sem overflow, tema claro e escuro.
- Cada página nova com 1.100+ palavras e ao menos 3 fontes.
