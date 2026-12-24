---
title: 'Git: como desfazer o último commit (e outros erros) sem apagar seu trabalho'
description: 'A diferença entre restore, reset, revert e reflog, com o comando certo para cada situação: descartar mudança, tirar arquivo do stage, corrigir o último commit, desfazer commit já enviado e recuperar o que parecia perdido.'
pillar: github
lang: pt
updated: 2026-12-13
published: 2026-12-13
sources:
  - name: 'Git — documentação oficial de git restore'
    url: 'https://git-scm.com/docs/git-restore'
  - name: 'Git — documentação oficial de git reset'
    url: 'https://git-scm.com/docs/git-reset'
  - name: 'Git — documentação oficial de git revert'
    url: 'https://git-scm.com/docs/git-revert'
  - name: 'Pro Git — livro oficial em português'
    url: 'https://git-scm.com/book/pt-br/v2'
---

Quase todo mundo aprende Git no susto: o commit foi para o lugar errado, o arquivo sumiu, a branch ficou com o histórico embaralhado. A boa notícia é que o Git foi feito para não perder trabalho. Com raras exceções, o que parece perdido ainda está lá.

O problema é que os comandos têm nomes parecidos e efeitos bem diferentes. `restore`, `reset` e `revert` não são sinônimos. Este guia mostra qual usar em cada situação, do menos perigoso ao mais perigoso.

## Antes de qualquer coisa: entenda as três áreas

O Git trabalha com três lugares:

1. **Diretório de trabalho** — os arquivos como você vê no editor.
2. **Stage (índice)** — o que foi marcado com `git add` e vai entrar no próximo commit.
3. **Histórico (commits)** — o que já foi salvo.

Desfazer algo é mover informação entre essas áreas. Saber onde o problema está evita usar um comando forte quando um fraco resolveria.

Um comando que ajuda sempre:

```bash
git status
```

Ele mostra o que está modificado, o que está no stage e o que está fora de controle de versão. Quase todo erro de Git começa com alguém rodando um comando sem ler o `status`.

## Situação 1: quero descartar mudanças em um arquivo

Você editou, se arrependeu, e o arquivo ainda **não foi adicionado** ao stage.

```bash
git restore caminho/do/arquivo.md
```

Isso volta o arquivo para a última versão commitada. As mudanças não commitadas são perdidas — não há como recuperar pelo Git, porque nunca foram salvas nele.

Para descartar tudo de uma vez:

```bash
git restore .
```

O comando antigo `git checkout -- arquivo` ainda funciona, mas `restore` existe justamente para deixar a intenção clara.

## Situação 2: adicionei ao stage e quero tirar

Você rodou `git add` e percebeu que o arquivo não deveria entrar neste commit.

```bash
git restore --staged caminho/do/arquivo.md
```

O arquivo sai do stage e volta para "modificado", **sem perder o conteúdo**. É o antigo `git reset HEAD arquivo`, que continua funcionando.

## Situação 3: o último commit está errado

### Só a mensagem

```bash
git commit --amend -m "mensagem correta"
```

Isso reescreve o último commit. Só faça isso se ele **ainda não foi enviado** para o repositório remoto. Se já foi, o histórico de quem baixou o projeto deixa de bater com o seu.

### Faltou um arquivo

```bash
git add arquivo-esquecido.md
git commit --amend --no-edit
```

O `--no-edit` mantém a mensagem original.

### O commit inteiro está errado, mas quero manter as mudanças

```bash
git reset --soft HEAD~1
```

O commit é desfeito e as mudanças voltam para o **stage**, prontas para um novo commit. Nada é perdido.

```bash
git reset HEAD~1
```

Aqui o commit é desfeito e as mudanças voltam como **modificadas**, fora do stage. É o `--mixed`, padrão do comando.

### Quero jogar o commit e as mudanças fora

```bash
git reset --hard HEAD~1
```

**Cuidado:** isso apaga o commit e também as alterações não commitadas. Use só quando tiver certeza. Mesmo assim, o commit ainda pode ser recuperado pelo `reflog` por um tempo (veja a Situação 6).

## Situação 4: o commit já foi enviado e está errado

Aqui a regra muda. Em histórico compartilhado, não se reescreve: desfaz-se com um commit novo.

```bash
git revert <hash-do-commit>
```

O `revert` cria um commit que aplica o inverso das mudanças. O histórico continua íntegro e ninguém precisa refazer o `pull`. Depois:

```bash
git push
```

Se o commit errado é o mais recente:

```bash
git revert HEAD
```

## Situação 5: o merge deu errado

### Ainda estou no meio do merge

```bash
git merge --abort
```

Volta tudo ao estado anterior ao merge.

### O merge foi concluído e commitado

Se ainda não foi enviado:

```bash
git reset --hard ORIG_HEAD
```

O `ORIG_HEAD` guarda a posição anterior a operações como merge e rebase. Se já foi enviado, use `git revert -m 1 <hash-do-merge>`.

## Situação 6: "perdi meus commits"

O `reflog` registra para onde o `HEAD` andou. Ele é a rede de segurança do Git.

```bash
git reflog
```

A saída mostra uma lista como `HEAD@{3}: reset: moving to HEAD~1`. Cada linha tem um hash. Para voltar a um estado anterior:

```bash
git reset --hard HEAD@{3}
```

Ou crie uma branch a partir do ponto perdido, o que é mais seguro:

```bash
git branch recuperado HEAD@{3}
```

Assim você compara o que estava lá sem mexer na branch atual.

Por padrão, o Git mantém essas entradas por cerca de 90 dias, mas esse prazo é configurável e não é uma garantia eterna. Quanto antes procurar, melhor.

## Situação 7: apaguei uma branch sem querer

```bash
git branch -a
git reflog
```

Se a branch tinha commits, o `reflog` mostra o último ponto dela. Recrie:

```bash
git branch nome-da-branch <hash>
```

## Situação 8: quero ver o que mudou antes de decidir

```bash
git diff
```

Mostra as diferenças ainda não adicionadas.

```bash
git diff --staged
```

Mostra o que está no stage, pronto para o commit.

```bash
git log --oneline -10
```

Mostra os últimos dez commits, um por linha. Com esses três comandos você enxerga o estado antes de agir — e deixa de usar `--hard` por impulso.

## Tabela de decisão

| Situação | Comando | Perde trabalho? |
|---|---|---|
| Descartar mudança não commitada | `git restore <arquivo>` | Sim, as mudanças |
| Tirar do stage | `git restore --staged <arquivo>` | Não |
| Corrigir mensagem do último commit | `git commit --amend -m "..."` | Não |
| Desfazer commit mantendo mudanças no stage | `git reset --soft HEAD~1` | Não |
| Desfazer commit mantendo mudanças fora do stage | `git reset HEAD~1` | Não |
| Desfazer commit e mudanças | `git reset --hard HEAD~1` | Sim (recuperável pelo reflog) |
| Desfazer commit já publicado | `git revert <hash>` | Não |
| Abortar merge em andamento | `git merge --abort` | Não |
| Recuperar estado anterior | `git reset --hard HEAD@{n}` ou `git branch recuperado HEAD@{n}` | Depende do alvo |

## Boas práticas que evitam socorro

- **Commit pequeno e frequente.** É mais fácil desfazer um commit de três linhas do que um de trezentas.
- **Leia o `git status` antes de agir.** Ele responde 80% das dúvidas.
- **Nunca use `--hard` em mudanças que você não quer perder.** Prefira `--soft` ou `--mixed`.
- **Em branch compartilhada, use `revert`.** Reescrever histórico alheio gera conflito para todo mundo.
- **Antes de comando destrutivo, crie uma branch de segurança:** `git branch backup-antes-do-reset`.
- **Faça `push` de trabalho importante.** Commit só local não tem backup.
- **Use `git stash` para guardar temporariamente** o que ainda não quer commitar:

```bash
git stash push -m "ajustes em andamento"
git stash list
git stash pop
```

## Checklist antes de "desfazer"

- [ ] Rodei `git status` e entendi o estado
- [ ] Sei se o commit já foi enviado ao remoto
- [ ] Escolhi o comando menos destrutivo que resolve
- [ ] Criei uma branch de segurança quando o comando é `--hard`
- [ ] Verifiquei o resultado com `git log --oneline`

## Perguntas frequentes

### `git reset --hard` apaga arquivos para sempre?

Não necessariamente. Commits continuam no `reflog` por um tempo. O que nunca foi commitado (arquivo novo, mudança não salva) não tem como ser recuperado pelo Git.

### Posso desfazer um `git push`?

Você pode enviar um commit novo que desfaz o anterior (`git revert` + `push`) ou, em casos controlados e combinados com a equipe, reescrever e forçar (`git push --force-with-lease`). Em repositório compartilhado, a segunda opção atrapalha os outros. Prefira `revert`.

### Qual a diferença entre `restore` e `reset`?

`restore` mexe em arquivos (diretório de trabalho e stage). `reset` move o ponteiro da branch e pode mexer no stage. Para desfazer mudança em arquivo, use `restore`; para desfazer commit, use `reset` ou `revert`.

### Perdi tudo com `reset --hard`. E agora?

Rode `git reflog`, encontre o hash anterior ao reset e crie uma branch: `git branch recuperado <hash>`. Se o trabalho nunca foi commitado, o Git não tem o que recuperar.

### `git checkout` ainda serve para desfazer?

Serve, mas é ambíguo: o mesmo comando troca de branch e restaura arquivo. `restore` e `switch` foram criados para separar essas funções. Em material novo, use os comandos específicos.

O resumo que resolve a maioria dos casos: **arquivo errado → `restore`; commit local errado → `reset`; commit publicado errado → `revert`; algo sumiu → `reflog`**.
