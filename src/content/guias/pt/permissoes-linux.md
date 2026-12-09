---
title: 'Permissões de arquivos no Linux: chmod, chown e o que cada letra significa'
description: 'Entenda r, w e x, o modo octal (644, 755, 600, 700), o modo simbólico, chown, chgrp, umask e sudo — com casos práticos para chave SSH, script e servidor web.'
pillar: linux
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'GNU Coreutils — manual oficial (ls, chmod, chown, chgrp)'
    url: 'https://www.gnu.org/software/coreutils/manual/coreutils.html'
  - name: 'Linux man-pages — chmod(1)'
    url: 'https://man7.org/linux/man-pages/man1/chmod.1.html'
  - name: 'GNU Bash Reference Manual — Bourne Shell Builtins (umask)'
    url: 'https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html'
  - name: 'Linux Foundation — Introduction to Linux (LFS101)'
    url: 'https://training.linuxfoundation.org/training/introduction-to-linux/'
---

Todo arquivo no Linux tem um dono, um grupo e três conjuntos de permissões. É isso que impede que alguém com acesso à máquina leia sua chave privada ou altere um site.

Este guia mostra como ler as permissões no terminal, como mudá-las e como resolver os problemas mais comuns.

## Por que as permissões existem

O sistema classifica cada pessoa em três categorias: **dono**, **grupo** e **outros** (todo mundo mais). Para cada uma, existem três permissões: ler, escrever e executar.

Na prática, o dono quase sempre pode tudo, o grupo pode fazer parte e os demais não podem nada. É essa separação que impede que uma falha em um programa vire acesso ao sistema.

## A anatomia do `ls -l`

O formato longo mostra as permissões:

```shell
ls -l
```

```
-rw-r--r--  1  marina  devs  4210  dez  3 09:14 relatorio.txt
```

Cada linha tem sete campos: permissões (com o tipo), número de links, dono, grupo, tamanho, data e nome.

- **Primeiro caractere: o tipo.** `-` é arquivo comum, `d` é diretório, `l` é link simbólico. (Outros tipos marcam dispositivos e sockets.)
- **Nove caracteres seguintes:** três para o **dono** (`u`), três para o **grupo** (`g`) e três para **outros** (`o`). Em `rw-r--r--`, o dono lê e escreve; grupo e demais só leem.

## O que r, w e x significam

Em um **arquivo**, o trio tem leitura direta:

- **r** (read): abrir e ler o conteúdo.
- **w** (write): alterar o conteúdo.
- **x** (execute): rodar o arquivo como programa.

Em um **diretório**, as mesmas letras mudam de sentido:

- **r**: listar os nomes que estão dentro da pasta.
- **w**: criar, renomear e apagar itens dentro da pasta.
- **x**: entrar na pasta e acessar os arquivos que estão dentro.

Sem `x` na pasta, mesmo com `r` e `w`, o sistema recusa o acesso aos arquivos de dentro. E vale guardar: **apagar um arquivo depende da escrita na pasta, não do arquivo** — quem escreve na pasta remove aquele item, mesmo com o arquivo em `600`.

## Modo octal: 644, 755, 600, 700 e o perigo do 777

No formato numérico, cada permissão vale um peso: **ler = 4**, **escrever = 2**, **executar = 1**. Cada trio (dono, grupo, outros) vira um dígito de 0 a 7.

- `644` = `rw-r--r--` — o dono lê e escreve, os demais só leem. Padrão de arquivo.
- `755` = `rwxr-xr-x` — o dono controla tudo, os demais leem e atravessam. Padrão de pasta.
- `600` = `rw-------` — só o dono lê e escreve.
- `700` = `rwx------` — só o dono acessa a pasta.
- `777` = `rwxrwxrwx` — qualquer usuário pode ler, escrever e executar.

**Evite 777.** Ele abre o arquivo para leitura, escrita e execução por qualquer usuário — o caminho mais curto para alguém alterar um script que roda sozinho. Se um arquivo parece precisar de permissão especial, o problema quase sempre está em outro lugar: diretório sem `x` ou grupo errado.

## Modo simbólico: u, g, o, a e os sinais + - =

O modo octal substitui todas as permissões de uma vez. O simbólico mexe só no que você aponta:

```shell
chmod u=rwx,g=rx,o=rx relatorio.txt
chmod u+x instalar.sh
chmod go-w relatorio.txt
```

- **Quem:** `u` (dono), `g` (grupo), `o` (outros), `a` (todos).
- **O que fazer:** `+` acrescenta, `-` remove, `=` define exatamente (apaga o resto).
- **Quais permissões:** `r`, `w` e `x`.

O `X` maiúsculo acrescenta execução só em diretórios ou arquivos já executáveis — permite `chmod -R a=,+rwX pasta`.

## chown e chgrp: quem é o dono

```shell
chown marina relatorio.txt
chown marina:devs relatorio.txt
chgrp devs relatorio.txt
```

`chown` muda o dono e, depois dos dois-pontos, o grupo. `chgrp` muda só o grupo. **Só o root troca o dono de um arquivo**; um usuário comum só muda o grupo para um grupo do qual faz parte.

A opção `-R` aplica a mudança em toda a árvore de pastas:

```shell
chown -R marina:devs /srv/projeto
```

**Use com cuidado.** Confira o caminho antes de apertar Enter: um `chown -R` errado em um servidor derruba o site inteiro.

## umask: o padrão de fábrica

Cada arquivo e pasta novos nasce com permissões tiradas do `umask`, uma máscara que "esconde" bits do modo padrão. O valor mais comum é `022`: arquivos nascem `644` e pastas `755`.

```shell
umask
umask -S
```

O primeiro mostra o valor em octal; o segundo, em formato legível. Para restringir mais nesta sessão, use `umask 077`: os arquivos nascem `600` e as pastas `700`.

## root e sudo: dois jeitos de ser administrador

**root** é um usuário como qualquer outro, mas passa por cima de qualquer verificação de permissão. **sudo** executa um comando específico com privilégio de root e devolve o controle para a sua conta.

Na prática, prefira `sudo`: o comando fica registrado em log e o erro fica isolado naquilo que você fez. Use root só quando precisar de uma sessão administrativa.

O princípio se chama **menor privilégio**: rode cada tarefa com o mínimo de poder necessário. Um script que roda como root vira alvo; com um usuário específico, o estrago é menor.

## Casos comuns

### Um script não executa

Rodar `./instalar.sh` e receber "Permission denied" costuma ter duas causas:

1. Falta a permissão de execução: `chmod +x instalar.sh`.
2. Falta a linha de cabeçalho: a primeira linha precisa ser algo como `#!/usr/bin/env bash`.

### Chave SSH

A chave privada nunca pode ser lida por outros. O OpenSSH recusa chaves mais abertas que isso:

```shell
chmod 600 ~/.ssh/id_ed25519
chmod 700 ~/.ssh
```

Com a chave em `644`, o ssh avisa "UNPROTECTED PRIVATE KEY FILE" e se recusa a usá-la. A pasta `.ssh` recebe `700` porque quem lista o conteúdo dela já sabe o que atacar.

### Arquivos de um servidor web

O servidor web (nginx, Apache) roda com um usuário próprio, como `www-data`. O conteúdo deve ser legível por ele:

```shell
chgrp -R www-data /var/www/site
find /var/www/site -type d -exec chmod 755 {} \;
find /var/www/site -type f -exec chmod 644 {} \;
```

Pastas precisam de `x` para o servidor atravessá-las; arquivos comuns não. Quem escreve é o dono, então o deploy continua com escrita.

### Pasta compartilhada entre duas pessoas

Crie um grupo, coloque as duas pessoas nele e use o grupo herdado:

```shell
groupadd equipe
usermod -aG equipe marina
usermod -aG equipe joao
chgrp -R equipe /srv/compartilhado
chmod -R 2775 /srv/compartilhado
```

O `2` à frente do `775` é o bit setgid: novos arquivos herdam o grupo `equipe`, não o de quem criou. Em volumes de rede o comportamento pode variar. Para o grupo novo valer, cada pessoa precisa abrir outra sessão (ou usar `newgrp equipe`).

## Checklist final

- [ ] Rodei `ls -l` antes de mexer em permissões
- [ ] Entendi que `x` em pasta é "entrar", não "executar"
- [ ] Nenhum arquivo ou pasta em `777`
- [ ] Script com `chmod +x` e `#!/usr/bin/env ...`
- [ ] Chave SSH em `600` e pasta `.ssh` em `700`
- [ ] Arquivos do servidor web em `644` e pastas em `755`
- [ ] `chown -R` com o caminho conferido
- [ ] Sei meu `umask` (`umask -S`)
- [ ] Usei `sudo` no lugar de root sempre que deu

## Perguntas frequentes

### Trocar a permissão do arquivo resolve o "Permission denied"?

Nem sempre. O erro pode vir do arquivo, do diretório que leva até ele ou do usuário que roda o comando. `ls -ld caminho/arquivo` mostra cada nível do caminho — comece pelo diretório: uma pasta sem `x` bloqueia tudo que está dentro.

### Posso usar 777 para resolver rápido?

Você resolve o sintoma e cria um problema maior: qualquer usuário passa a escrever naquele arquivo. Quase sempre a causa é um diretório sem `x` ou um grupo errado. Volte uma etapa e ajuste a causa.

### chmod e chown são a mesma coisa?

Não. `chmod` muda **as permissões** (quem pode fazer o quê). `chown` muda **a posse** (quem é o dono e de qual grupo o arquivo faz parte). Na prática, quase tudo se resolve com `chmod` e `chgrp`.

---

Permissões são um dos poucos assuntos em que entender dez minutos evita horas de erro. Quando algo falha, comece pelo `ls -l` e siga a cadeia de diretórios até o culpado.
