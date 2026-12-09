---
title: 'Git no terminal: os comandos do dia a dia'
description: 'Guia prático dos comandos Git que você mais usa no terminal: status, diff, log, add, commit, push, pull, branch, switch, remote, stash e as formas seguras de desfazer.'
pillar: github
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'Git — Documentação do git-restore'
    url: 'https://git-scm.com/docs/git-restore'
  - name: 'Git — Documentação do git-stash'
    url: 'https://git-scm.com/docs/git-stash'
  - name: 'GitHub Docs — Ignoring files'
    url: 'https://docs.github.com/en/get-started/git-basics/ignoring-files'
  - name: 'GitHub Docs — About large files on GitHub'
    url: 'https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github'
---

O terminal parece mais difícil do que é porque mostra tudo sem filtro: nome da branch, lista de arquivos, mensagens de erro em inglês. Mas o Git do dia a dia se resume a poucos comandos repetidos o tempo todo.

São três etapas que se alternam: **enxergar** o que mudou (`status`, `diff`, `log`), **gravar** o que você fez (`add`, `commit`) e **enviar** ao repositório remoto (`push`). O resto completa o trabalho: `clone`, `fetch`, `pull`, `branch`, `switch`, `remote`.

**Antes de gravar qualquer coisa, rode `git status`.** Ele diz em que branch você está, o que mudou e o que ainda falta.

## Enxergar: status, diff e log

### git status

`git status` mostra o estado do repositório: em qual branch você está, o que mudou, o que está marcado para o commit e o que ainda não é rastreado.

- `git status` — visão completa, com explicações em texto.
- `git status -s` — versão curta, uma linha por arquivo.

**As duas listas mostram o que mudou e o que está marcado** para ir no commit.

### git diff

`git diff` mostra as mudanças **ainda não marcadas** — a diferença entre a sua pasta de trabalho e o que está no índice.

- `git diff` — alterações não marcadas.
- `git diff --staged` — o que já está marcado para o próximo commit.
- `git diff HEAD` — tudo que mudou desde o último commit.

Arquivos novos não aparecem no `git diff`; quem avisa é o `git status`.

### git log

`git log` mostra o histórico de commits, do mais recente para o mais antigo.

- `git log --oneline` — uma linha por commit, com o resumo da mensagem.
- `git log --oneline --graph` — desenha as branches como um mapa.
- `git log -p -- arquivo` — só o histórico de um arquivo, com as diferenças.

## Gravar: add e commit

`git add` marca arquivos para o próximo commit. `git commit` grava essa marcação no histórico.

```
git add .
git commit -m "Corrige o cálculo do total do carrinho"
```

`git add .` marca tudo que mudou na pasta atual e nas subpastas. Para escolher arquivo por arquivo, use `git add nome-do-arquivo`; o `git add -p` abre uma seleção interativa.

**A mensagem do commit explica o que mudou e por quê.** "Corrige o cálculo do total do carrinho" serve; "ajustes" não.

Para corrigir o último commit (a mensagem ou um arquivo que faltou):

```
git add arquivo-que-esqueci
git commit --amend -m "Mensagem corrigida"
```

**O `--amend` reescreve o commit anterior.** Se ele já foi enviado, o reenvio exige `git push --force-with-lease`, aceitável só em branch que só você usa.

## Enviar: clone, remote, fetch, pull e push

### Clonar e configurar o remoto

```
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO
```

O clone baixa o repositório com todo o histórico e cria o remoto `origin`. Para conferir ou corrigir:

```
git remote -v
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO
git remote set-url origin https://github.com/OUTRA-URL
```

`git remote -v` mostra nome e URL de cada remoto. `origin` é convenção, não regra.

### Buscar e integrar

`git fetch` **apenas baixa** o que há de novo no remoto e guarda em `origin/nome-da-branch`. Seu trabalho fica como está.

`git pull` faz fetch e integra na sua branch, normalmente com um merge.

```
git fetch origin
git pull
```

**Na dúvida, use `git fetch` primeiro:** ele mostra o que veio de fora sem mexer no seu código, e você decide como integrar. Se o pull usa merge ou rebase depende da configuração `pull.rebase` — **pode variar**.

Para enviar, `git push`. Na primeira vez de uma branch nova, ligue a branch local à remota:

```
git push -u origin feat/cadastro
```

## Branches: branch e switch

`git branch` lista as branches; `git switch` troca de branch.

```
git branch
git branch -a
git switch -c feat/cadastro
git switch main
git switch -
```

`git branch -a` mostra as locais e as remotas. `git switch -c` cria a branch e entra nela. `git switch -` volta para a anterior. O comando existe a partir do Git 2.23; antes, era `git checkout`.

Para apagar uma branch já mesclada: `git branch -d nome`. O `-d` recusa trabalho não mesclado; o `-D` apaga sem perguntar.

## Desfazer sem medo

São quatro comandos para desfazer, e eles não são iguais. A escolha depende de **se o trabalho já foi gravado** e **se já foi enviado**.

### git restore: descartar mudanças não gravadas

```
git restore arquivo.txt
git restore --staged arquivo.txt
git restore --source HEAD~1 arquivo.txt
```

Sem opção, o `restore` devolve o arquivo ao estado marcado — **e descarta o que você editou**. Com `--staged`, ele só tira o arquivo da lista do próximo commit. Com `--source`, puxa a versão de outro commit.

### git revert: desfazer um commit já enviado

```
git revert abc1234
```

O `revert` **cria um commit novo** que desfaz o efeito de um commit antigo. Nada é reescrito — é a opção segura para branch compartilhada.

### git reset: reescrever o histórico local

```
git reset --soft abc1234
git reset --mixed abc1234
git reset --hard abc1234
```

O `reset` move o ponteiro da branch para outro commit. Cada opção muda quanto do seu trabalho continua no lugar:

- `--soft` — mantém a marcação e o conteúdo da pasta. Nada se perde.
- `--mixed` (padrão) — mantém o conteúdo da pasta, mas limpa a marcação.
- `--hard` — **apaga também o que está na sua pasta**, inclusive o que nunca foi commitado.

**O `reset` reescreve o histórico da branch.** Numa branch só sua, tudo bem. Numa branch que outras pessoas usam, o próximo `push` é recusado por não ser avanço rápido, e forçar o envio apaga o trabalho delas. **Em branch compartilhada, prefira `git revert`.**

### git stash: guardar o trabalho do meio

```
git stash push -m "ajustes do formulário"
git stash list
git stash show -p
git stash pop
```

O `stash` limpa a pasta e guarda as mudanças num armário separado. `git stash pop` traz de volta e remove da lista; `git stash apply` mantém na lista; `git stash show -p` mostra o que tem dentro.

**O stash serve para trocar de contexto**, não para guardar trabalho por dias.

## O que é .gitignore

O `.gitignore` é um arquivo de texto na raiz do repositório que lista o que **não deve** entrar nos commits: senhas, arquivos temporários, pastas de build.

```
.env
node_modules/
*.log
```

Uma linha por padrão. O `*` casa com qualquer coisa dentro do nome, e uma pasta com `/` no fim é ignorada inteira. Linhas com `#` são comentários.

**A regra só vale para arquivos ainda não commitados.** Um arquivo já rastreado continua sendo rastreado mesmo depois de você adicionar a regra. Para parar de rastrear:

```
git rm --cached .env
```

O arquivo continua no seu computador, mas sai do controle de versão. Para conferir a regra, `git check-ignore -v nome-do-arquivo` mostra a linha aplicada.

## Erros comuns

**Push recusado com "non-fast-forward".** Alguém enviou commits para a mesma branch antes de você, e o Git recusa para não perder trabalho. Rode `git fetch origin`, depois `git pull` para integrar, e repita o `push`. **Não use `--force` para destravar**: ele pode apagar o que a outra pessoa mandou.

**Conflito de merge.** Duas alterações mexeram nas mesmas linhas. O arquivo vem com marcadores `<<<<<<<`, `=======` e `>>>>>>>`. Abra, decida o que fica, apague os marcadores, rode `git add` e grave o commit. Para desistir: `git merge --abort`.

**Commit no lugar errado.** Você committou na `main` sem querer. Se ainda não enviou, `git reset --soft HEAD~1` devolve o commit para a branch certa. Se já enviou, o caminho seguro é `git revert` seguido de `push`.

**Arquivo grande demais.** O GitHub avisa acima de 50 MiB por arquivo e bloqueia acima de 100 MiB. Se o arquivo entrou sem querer e o commit não foi enviado, use `git rm --cached arquivo-grande`, adicione a regra no `.gitignore` e faça `git commit --amend`. Se já foi enviado, remover do histórico exige ferramenta extra (`git filter-repo`); para arquivos grandes, o GitHub recomenda o Git LFS.

## Checklist final

- [ ] `git status` antes de gravar
- [ ] `git diff` conferindo o que mudou
- [ ] `git add` arquivo por arquivo, ou `git add -p`
- [ ] `git commit -m` com mensagem que diz o quê e o porquê
- [ ] `git fetch` antes de integrar
- [ ] `git push -u origin <branch>` na primeira vez
- [ ] `git log --oneline --graph` para conferir o histórico
- [ ] `.gitignore` no lugar, com senhas e pastas de build fora
- [ ] `git revert` em vez de `reset` quando o commit já foi enviado
- [ ] Nada de `--force` em branch compartilhada

## Perguntas frequentes

### Qual a diferença entre fetch e pull?

`git fetch` só **baixa** o que mudou no remoto; seu trabalho fica como está. `git pull` baixa **e integra** na sua branch, criando um commit de merge.

### Perdi um trabalho depois de um reset. Tem volta?

Em geral sim. O Git guarda os pontos por onde a branch passou por um tempo no *reflog*. Rode `git reflog`, ache o commit antigo e restaure com `git reset --hard <hash>`. **Quanto antes, melhor**: o reflog sofre limpeza automática.

### Como corrijo um commit já enviado?

Dois caminhos. `git revert <commit>` **cria um commit que desfaz** o anterior e é seguro para branch compartilhada. `git commit --amend` **reescreve** o commit: mais limpo, mas muda o identificador e exige `git push --force-with-lease` — só em branch só sua.
