---
title: 'Comandos Linux essenciais: o guia para começar no terminal'
description: 'Os comandos que resolvem o dia a dia no terminal Linux: pedir ajuda com man e --help, navegar pastas, criar e apagar arquivos, buscar textos, instalar pacotes e encerrar processos.'
pillar: linux
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'GNU Coreutils — manual oficial'
    url: 'https://www.gnu.org/software/coreutils/manual/coreutils.html'
  - name: 'Ubuntu Server documentation — Command-line cheat sheet'
    url: 'https://documentation.ubuntu.com/server/reference/cli-cheatsheet/'
  - name: 'Fedora — dnf(8) Command Reference'
    url: 'https://man7.org/linux/man-pages/man8/dnf.8.html'
  - name: 'Arch Linux — pacman(8)'
    url: 'https://man.archlinux.org/man/pacman.8.en'
---

O terminal parece um programador de outra época: tela preta, texto, nenhum botão. Na prática, é o lugar mais direto que existe para falar com o computador. Você digita um comando, ele executa e mostra o que aconteceu.

Este guia reúne os comandos que resolvem o dia a dia: onde estou, o que existe aqui, como criar e apagar arquivos, como achar um texto, como instalar um programa e como parar o que travou. Cada comando é explicado no momento em que aparece.

## Como o terminal funciona

O prompt (o símbolo `usuario@maquina:~$`) mostra onde você está e o que ele espera. Depois do prompt, você digita o comando e aperta Enter.

Duas teclas resolvem a maior parte dos imprevistos: **Ctrl+C** interrompe o comando que está rodando, e a **seta para cima** recupera comandos anteriores. O **Tab** completa nomes de arquivo e pasta — apertar Tab duas vezes lista as opções.

Todo comando segue a mesma lógica: nome do programa, opções (começam com `-`) e argumentos (o que o programa vai usar). `ls -la /home` quer dizer: liste, em formato longo, incluindo arquivos ocultos, o conteúdo de `/home`.

## Pedir ajuda: man e --help

Ninguém memoriza todos os comandos. O terminal traz a documentação junto.

```shell
man ls
```

Abre o manual do `ls`. Navegue com as setas e pressione `q` para sair. Para buscar um comando pelo que ele faz, use `man -k palavra-chave` ou `apropos palavra-chave`.

Se você quer só uma lista rápida de opções:

```shell
ls --help
```

Quase todo programa do Linux aceita `--help` e `--version`. É o primeiro recurso antes de perguntar em fórum.

## Onde estou e o que existe aqui

```shell
pwd
ls -la
```

`pwd` mostra o diretório atual. `ls -la` lista o conteúdo: o `-l` traz permissões, dono, tamanho e data; o `-a` inclui os arquivos ocultos, que começam com ponto.

Para mudar de pasta, use `cd`:

```shell
cd Documentos
cd ..
cd ~
cd -
```

`..` sobe um nível, `~` leva para a sua pasta pessoal e `-` volta para onde você estava antes. Caminhos podem ser absolutos (`/home/ana/Documentos`) ou relativos (`Documentos/`).

## Criar, copiar, mover e apagar

```shell
mkdir -p notas/2026
touch notas/2026/hoje.md
cp -r notas backup-notas
mv notas/2026/hoje.md notas/2026/ontem.md
rm notas/2026/ontem.md
```

`mkdir -p` cria a pasta e os níveis intermediários; sem o `-p`, falha se o caminho já existir. `touch` cria um arquivo vazio ou atualiza a data de modificação. `cp -r` copia uma pasta inteira. `mv` renomeia ou move. `rm` apaga arquivo; para pasta, use `rm -r`.

**Apagar não tem volta.** Antes de rodar qualquer `rm`, confira o nome e o caminho com `ls`.

## Ler arquivos sem se perder

```shell
cat notas.txt
less notas.txt
head -n 20 notas.txt
tail -n 20 notas.txt
tail -f servidor.log
```

`cat` despeja o arquivo inteiro na tela — melhor para arquivos pequenos. `less` abre um visualizador: aperte `q` para sair, `/` para buscar, `n` para ir à próxima ocorrência. `head` mostra as primeiras linhas e `tail` as últimas (10 por padrão). `tail -f` acompanha o arquivo em tempo real, útil para acompanhar logs.

## Buscar conteúdo e arquivos

Para procurar um texto dentro de arquivos:

```shell
grep -rn "senha" ~/Documentos
```

O `-r` percorre as subpastas, o `-n` mostra o número da linha e o `-i` ignora maiúsculas e minúsculas.

Para procurar arquivos pelo nome:

```shell
find . -name "*.pdf"
find ~ -type f -name "relatorio*" -size +1M
```

`find` caminha a árvore de pastas a partir do ponto indicado — `find .` parte do diretório atual. Combine `-name`, `-type` (`f` para arquivo, `d` para pasta) e `-size` para filtrar.

## Permissões: chmod e chown

Cada arquivo tem três permissões — ler, escrever e executar — para o dono, para o grupo e para os outros. O `ls -l` mostra isso na primeira coluna.

```shell
chmod 644 relatorio.txt
chmod +x instalar.sh
chown ana:projetos relatorio.txt
```

`chmod` muda as permissões e `chown` muda o dono, com o grupo depois dos dois-pontos. O formato numérico de três dígitos é `dono-grupo-outros`: `644` é o padrão comum de arquivo e `755` o de script executável. Quando o arquivo é de outro usuário, é preciso `sudo`.

**Permissão é decisão de segurança, não ajuste de técnica.** Aplicar `777` resolve um erro na hora e abre a porta para qualquer pessoa da máquina. Prefira a permissão mínima que funciona.

## Instalar pacotes

Cada distribuição tem seu gerenciador de pacotes, e os comandos **podem variar** entre famílias diferentes.

**Ubuntu, Debian e derivados:**

```shell
sudo apt update
sudo apt install htop
sudo apt remove htop
apt search editor
```

**Fedora, RHEL e derivados:**

```shell
sudo dnf install htop
sudo dnf remove htop
dnf search editor
sudo dnf upgrade
```

**Arch Linux:**

```shell
sudo pacman -Syu
sudo pacman -S htop
sudo pacman -R htop
pacman -Ss editor
```

No `apt`, o `update` apenas renova a lista de pacotes disponíveis; a instalação é o passo seguinte. No `pacman`, use `-Syu` para atualizar o sistema — **nunca `-Sy` sozinho**, porque isso instala pacotes com uma base de dados antiga. Em scripts, prefira `apt-get` ao `apt`, que é feito para uso interativo.

## Ver e parar processos

```shell
ps aux
top
kill 1234
```

`ps aux` mostra todos os processos em execução, com o PID (o número) de cada um. `top` atualiza a lista em tempo real e sai com `q`. Se preferir uma interface mais amigável, o `htop` — nem sempre vem instalado — mostra cores e busca.

`kill 1234` pede ao processo que termine. Se ele insistir, `kill -9 1234` encerra sem aviso: use só como último recurso.

## Pipes e redirecionamento

O `|` liga a saída de um comando na entrada de outro:

```shell
ps aux | grep firefox
```

O `>` grava a saída em um arquivo, **apagando o que havia antes**. O `>>` acrescenta ao final:

```shell
comando > resultado.txt
comando >> historico.txt
```

Para esconder a saída, use `> /dev/null`. Para gravar erros junto com a saída normal: `comando > arquivo 2>&1`.

## Segurança: rodar comandos com cuidado

O terminal dá poder de administrador a quem digita. Use esse poder com ritmo.

- **Nunca cole um comando que você não entendeu.** Se veio de uma página, de um fórum ou de um vídeo, leia antes. Comando copiado às cegas é a origem mais comum de problema.
- **Desconfie de `sudo rm -rf`.** A combinação apaga recursivamente, sem confirmação e sem lixeira. Um espaço digitado a mais já basta.
- **Não use `sudo` por hábito.** Ele é necessário quando o comando exige privilégio de administrador, e em mais nada.
- **Confira antes de apagar:** `ls` antes de `rm`, `du -sh pasta` antes de limpar.

## Checklist final

- [ ] Entendi a diferença entre prompt, comando, opção e argumento
- [ ] Sei pedir ajuda com `man` e com `--help`
- [ ] Sei me localizar com `pwd`, `ls -la` e `cd`
- [ ] Consigo criar, copiar, mover e apagar com segurança
- [ ] Leio arquivos com `less`, `head` e `tail`
- [ ] Encontro textos com `grep` e arquivos com `find`
- [ ] Entendo o que `chmod` e `chown` alteram
- [ ] Instalo pacotes pelo gerenciador da minha distribuição
- [ ] Vejo processos com `ps` e encerro com `kill`
- [ ] Uso `|` e `>` sem sobrescrever o que já existe

## Perguntas frequentes

### Preciso decorar todos esses comandos?

Não. O que importa é saber **onde pedir ajuda** (`man`, `--help`) e ter noção do que existe. Os comandos mais usados — `ls`, `cd`, `cat`, `grep` — entram sozinhos com a repetição.

### Posso usar `rm -rf` sem medo?

Não. `rm -rf` apaga sem perguntar e sem lixeira, e um caminho errado já causa o estrago. Confira a pasta com `ls` antes e, na dúvida, mova o que é duvidoso para uma pasta temporária em vez de apagar.

### "command not found" significa que o programa não existe?

Nem sempre. Em Ubuntu e derivados o terminal costuma sugerir o pacote a instalar (`Try: apt install nome`). Use a sugestão, mas confira o nome antes de instalar — pacotes com nomes parecidos não são o mesmo software.

O terminal deixa de assustar quando você para de decorar e começa a consultar. O resto você busca com `man` quando precisa.
