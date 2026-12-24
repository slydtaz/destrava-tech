---
title: 'Branch, commit e pull request: como contribuir em código sem quebrar nada'
description: 'Guia prático de Git e GitHub: por que usar branch, como criar, commitar, enviar, abrir pull request, pedir revisão, como dar merge no GitHub e resolver conflitos.'
pillar: github
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'GitHub Docs — Criar um pull request'
    url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request'
  - name: 'GitHub Docs — Pull request merges (estratégias de merge)'
    url: 'https://docs.github.com/en/pull-requests/reference/pull-request-merges'
  - name: 'GitHub Docs — Resolver conflito de merge pela linha de comando'
    url: 'https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/resolving-a-merge-conflict-using-the-command-line'
  - name: 'Git — Documentação do git-switch'
    url: 'https://git-scm.com/docs/git-switch'
---

Trabalhar em código é fácil até duas pessoas mexerem no mesmo arquivo. A branch cria um espaço separado para testar uma mudança sem encostar no código que já funciona. Este guia vai da criação da branch até o merge. Os nomes das telas mudam entre GitHub Desktop, site do GitHub e terminal — o texto avisa onde houver diferença.

## Por que usar uma branch

A branch `main` (às vezes `master`) é a que costuma estar no ar e precisa continuar funcionando o tempo todo.

**Trabalhar direto na main transforma todo erro em problema de todo mundo.** Um commit pela metade, um arquivo em branco, um ajuste experimental: nada disso deveria chegar à branch dos outros.

Uma branch é só um ponteiro para um commit: não é cópia do projeto e criar uma é instantâneo. Ela dá **isolamento** (a main segue intacta), **paralelismo** (duas tarefas avançam sem esperar) e **ponto de retorno** (se a ideia não vingar, apague a branch).

Prefixos como `feat/` e `fix/` dizem a intenção; o padrão varia de time para time.

## Criar a branch

No terminal, dentro do repositório:

```
git switch -c feat/cadastro
```

O `-c` (de *create*) cria a branch e já entra nela. O `git switch` existe a partir do Git 2.23; antes disso, use `git checkout -b`. Para atualizar a base antes: `git switch main`, `git pull` e só então o `git switch -c`.

**No GitHub Desktop:** clique em **Current Branch**, depois em **New Branch**, escolha a base em "Create branch based on..." e clique em **Create Branch**. No site do GitHub, o seletor de branches do repositório faz o mesmo papel.

## Fazer o commit e enviar

Antes de commitar, veja o que está na mesa com `git status` e `git diff`. Depois grave:

```
git add .
git commit -m "Cria formulário de cadastro"
```

`git add .` marca tudo que mudou na pasta atual; arquivo por arquivo, use `git add nome-do-arquivo`. A mensagem deve explicar **o que** mudou e **por quê**: "Corrige erro de layout" diz mais do que "ajustes".

Envie a branch ao GitHub. O `-u` liga a branch local à remota e encurta os próximos envios:

```
git push -u origin feat/cadastro
```

No GitHub Desktop, o botão **Push origin** faz o mesmo.

## Abrir o pull request

O pull request (PR) é o pedido para juntar sua branch com a base. Ele vira a central de conversa: comenta-se, pede-se mudanças e só então se mescla.

**No site do GitHub:** na página do repositório, escolha sua branch no menu **Branch**, clique em **Compare & pull request**, confirme a base (de onde entra) e a comparação (de onde vem), escreva título e descrição e clique em **Create Pull Request**. Há a opção de rascunho (*draft*) enquanto o trabalho está em andamento.

**No GitHub Desktop:** clique em **Preview Pull Request**, confira a base no campo *base:* e clique em **Create Pull Request**.

**No terminal**, com o GitHub CLI:

```
gh pr create --base main --head feat/cadastro
```

O `--base` diz de onde entra, o `--head` de onde vem. Erro comum: trocar os dois.

A descrição do PR deve explicar **o que muda, por que muda e como testar**.

## Revisão

Quem revisa pode comentar em linhas específicas, pedir ajustes ou aprovar: **Comment**, **Approve** e **Request changes**. Use o botão de revisão na página do PR para escolher a pessoa ou o time. Repositórios com regras de proteção podem exigir aprovações antes do merge.

Não leia "Request changes" como crítica: é o caminho mais curto para o código entrar.

## Merge: três formas de juntar

No botão de merge do PR, o GitHub oferece três opções. As três funcionam; a escolha é convenção do time.

**Merge commit** (padrão): cria um commit que junta a branch e preserva todos os commits dela. Bom quando cada commit tem valor próprio.

**Squash and merge**: junta todos os commits do PR em um único commit na base. Bom quando o PR é uma mudança só e os commits eram rascunho. A mensagem pode ser editada antes de confirmar.

**Rebase and merge**: reaplica os commits do PR um a um no topo da base, sem commit de merge, deixando o histórico reto. O GitHub **sempre cria novos identificadores de commit** nesse modo.

O repositório pode desabilitar opções; se a que você quer não aparece, consulte a documentação.

## Atualizar a branch com a main

Quando a main avança, sua branch fica para trás. Atualizar antes de mesclar evita surpresa na revisão.

**Na página do PR**, **Update branch** faz um merge da base na sua branch; o menu ao lado oferece **Update with rebase**, que reaplica seus commits por cima. Os botões só aparecem sem conflito.

No terminal:

```
git fetch origin
git merge origin/main
```

ou, para o histórico reto:

```
git fetch origin
git rebase origin/main
git push --force-with-lease
```

`git pull --rebase` faz fetch e rebase em um passo só. Repositórios com `pull.rebase` mudam o padrão — **confira a configuração**.

## Resolver conflito passo a passo

Conflito acontece quando duas alterações mexem nas mesmas linhas: é o Git avisando que falta uma decisão.

1. **Veja o que está em conflito.** `git status` lista os arquivos em "Unmerged paths".
2. **Abra o arquivo.** Ele vem com marcadores no meio:

```
<<<<<<< HEAD
versão que está na sua branch
=======
versão que veio da outra branch
>>>>>>> main
```

3. **Decida o que fica.** Só a sua, só a outra, ou uma combinação. Apague os marcadores `<<<<<<<`, `=======` e `>>>>>>>`.
4. **Confira e rode os testes.** Conflito resolvido na mão pode gerar código quebrado.
5. **Marque e grave:**

```
git add .
git commit -m "Resolve conflito do formulário de cadastro"
```

Num rebase, em vez do commit você continua com `git rebase --continue`. **Para desistir**, use `git rebase --abort` (rebase) ou `git merge --abort` (merge): nenhum dos dois descarta trabalho commitado. Conflito entre linhas do próprio PR também se resolve no site.

## Pull request pequeno, revisão rápida

**O tamanho do PR é o que mais muda o tempo de revisão.** Dez linhas passam em minutos; mil linhas viram fila.

- **Uma mudança por PR.** Formatação junto com correção de bug só confunde quem revisa.
- **Diff de algumas centenas de linhas** é uma boa régua prática; o limite varia de time para time.
- **Descreva como testar.** Se o revisor precisa adivinhar, ele adia.
- **Deixe a branch curta.** Quanto mais tempo aberta, mais chance de conflito com a main.

## Erros comuns

**`git push --force` para "destravar" o envio.** O `--force` desliga a proteção contra sobrescrever trabalho de outra pessoa e pode apagar commits do remoto. Se você reescreveu o histórico de uma branch só sua, prefira `--force-with-lease`. Nunca use force push na `main`.

**PR com 40 arquivos.** Custa horas de revisão e costuma ser devolvido. Divida.

**Pânico no meio do conflito.** Você pode sempre abortar e recomeçar; `git log --oneline --graph` mostra a origem de cada versão.

**Commit vago.** "wip" e "ajustes" não explicam nada e atrapalham o `git log`.

## Checklist final

- [ ] Branch criada a partir da main atualizada
- [ ] Nome da branch diz a intenção
- [ ] Commits com mensagem explicativa
- [ ] `git push -u origin <branch>` feito
- [ ] PR aberto com base e comparação conferidas
- [ ] Descrição do PR explica o que muda e como testar
- [ ] Revisão pedida a alguém
- [ ] Branch atualizada com a main antes de mesclar

## Perguntas frequentes

### Rebase ou merge, qual eu uso?

Depende do que o time já faz. **Sem certeza, use merge commit**: preserva tudo e não reescreve o histórico. Rebase e squash mudam os identificadores dos commits e exigem force push depois de enviados. Em repositório com regra própria, siga a regra.

### Perdi o trabalho depois de um rebase, dá para recuperar?

Em geral sim. O Git guarda versões antigas da branch por um tempo no *reflog*. Olhe com `git reflog` e procure o commit antigo, restaurável com `git reset --hard <hash>`. **Quanto antes, melhor** — o reflog sofre limpeza automática.

### Posso editar um PR depois de abrir?

Pode. Continue fazendo commits na mesma branch e dando push: as mudanças entram no PR automaticamente. Só não reescreva o histórico com force push depois que a revisão começou — as revisões anteriores podem ficar desatualizadas.
