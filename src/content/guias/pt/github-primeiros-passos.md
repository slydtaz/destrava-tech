---
title: 'GitHub do zero: como funciona, primeiros passos e primeiro repositório'
description: 'Como funciona o GitHub na prática para iniciantes: a diferença entre Git e GitHub, criação de conta com verificação em duas etapas, primeiro repositório, primeiro commit, clonagem e o ciclo add, commit e push.'
pillar: github
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'GitHub Docs — Sobre o Git e o GitHub'
    url: 'https://docs.github.com/en/get-started/using-git/about-git'
  - name: 'GitHub Docs — Configurando a verificação em duas etapas'
    url: 'https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication'
  - name: 'GitHub Docs — Criando um novo repositório'
    url: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository'
  - name: 'GitHub Docs — Sobre o GitHub Pages'
    url: 'https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages'
---

Git e GitHub viraram quase sinônimos na conversa, mas não são a mesma coisa. Muita gente trava no primeiro erro por causa disso: tenta rodar no terminal o que só existe no navegador.

Este é o caminho do zero até o primeiro projeto: conta segura, repositório, primeiro commit, instalação e o ciclo add, commit, push.

## Git e GitHub não são a mesma coisa

**Git é o programa** de controle de versão. Ele roda na sua máquina e registra o histórico das alterações: o que mudou, quem mudou, quando e por quê. Com ele, você volta a qualquer versão anterior.

**GitHub é o serviço online** que hospeda os repositórios Git e acrescenta ferramentas: issues, pull requests, revisão de código, automações e publicação de sites.

Os dois funcionam separados: dá para usar Git sem conta no GitHub, e dá para usar o GitHub inteiro pelo navegador, sem instalar nada.

## Passo 1: criar a conta e ativar a verificação em duas etapas

Crie a conta em github.com com um e-mail que você usa: é por ele que chegam os avisos de segurança.

Ative a **verificação em duas etapas** (2FA): Settings → **Access** → Password and authentication → Two-factor authentication → Enable two-factor authentication. A GitHub **recomenda um aplicativo de código (TOTP)** no celular, com código de seis dígitos que muda a cada 30 segundos; o SMS é mais fácil de interceptar.

Ao ativar, o GitHub pede para **baixar os códigos de recuperação**. Guarde-os em local seguro. O passo a passo completo, com chave de segurança e passkey, está no [guia de segurança no GitHub](/guias/github-seguranca-2fa-chaves/).

## Passo 2: criar um repositório com README

No canto superior direito, clique em **+** e depois em **New repository**. Preencha o nome, escreva uma descrição curta e escolha a visibilidade: **público** (qualquer pessoa vê) ou **privado** (só quem você convidar). Espaços no nome viram hífen.

Marque **Add a README file**. O README é o primeiro arquivo que o visitante vê, e a documentação do GitHub recomenda que ele responda ao básico: o que o projeto faz, como usar e onde pedir ajuda.

Aproveite e crie um **.gitignore** no mesmo momento: ele lista o que não deve entrar no repositório, como senhas e chaves. Criar depois dá mais trabalho: o que já foi versionado precisa sair do histórico. Se o projeto ainda não está pronto para o mundo, comece **privado**.

## Passo 3: o primeiro commit pela web

Dá para fazer o primeiro commit sem instalar nada, direto no navegador. Entre no repositório, clique em **Add file** e escolha **Create new file** para texto ou **Upload files** para o computador.

Escreva o arquivo, preencha a **mensagem do commit** com uma frase que diga o que mudou e escolha em qual branch salvar. Em repositório novo, salvar direto na branch principal é normal. Clique em **Commit changes** e pronto.

Pela web, o envio é limitado a 25 MiB por arquivo e 100 arquivos por vez; para o resto, use o Git ou o Git LFS.

## Passo 4: instalar o GitHub Desktop ou o Git e clonar

Há dois caminhos, e você pode começar por qualquer um.

**GitHub Desktop** é um aplicativo gratuito, de código aberto e com interface gráfica, disponível para Windows e macOS. Ele mostra as alterações antes de confirmar e faz login direto na conta do GitHub. Baixe em desktop.github.com.

**Git** é o programa de linha de comando, instalado no site oficial git-scm.com/downloads. Roda em Windows, macOS e Linux. Na primeira vez, diga ao Git quem você é:

```shell
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

Na página do repositório, use o botão **Code** e copie a URL em HTTPS. No terminal:

```shell
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO
```

No GitHub Desktop, o caminho é **Open with GitHub Desktop**. O clone baixa uma cópia do repositório, com todo o histórico.

## O ciclo add, commit e push

O commit é um **retrato** do estado dos seus arquivos, com autor, data e mensagem — o que permite voltar atrás.

- `git status` mostra o que mudou.
- `git add .` marca as alterações para o próximo retrato.
- `git commit -m "mensagem"` salva esse retrato no histórico local.
- `git push` envia os commits para o GitHub.

O fluxo é sempre o mesmo: edite o arquivo, `git status`, `git add`, `git commit`, `git push`. **O commit salva localmente; só o push envia para o GitHub.**

**Se o push for recusado** com a mensagem "non-fast-forward updates were rejected", alguém mexeu no repositório antes de você: rode `git pull` e repita. **Se for bloqueado por segredo**, o GitHub detectou um token ou senha no commit: remova o segredo e gere um token novo.

## O que é uma issue

Issue é uma conversa organizada dentro do repositório. Ela registra um bug, uma melhoria, uma tarefa ou uma dúvida — cada uma ganha um número e pode receber etiquetas, responsáveis e comentários.

Abra a aba **Issues**, clique em **New issue** e escreva um título curto e descritivo. Use para registrar um erro com os passos para reproduzir, propor uma melhoria, listar o que falta ou discutir uma decisão com quem mantém o projeto. Para tarefas grandes, quebre a issue em **sub-issues**.

Issue e pull request não são a mesma coisa: **a issue é a conversa sobre o trabalho; o pull request é a mudança de código.**

## GitHub Pages: o próximo passo

Com o repositório criado e o ciclo dominado, o passo natural é publicar um site. O **GitHub Pages** pega arquivos estáticos (HTML, CSS e JavaScript) do repositório, executa um build opcional e publica o site.

São dois tipos: o **site da conta** (repositório chamado `SEU-USUARIO.github.io`, um por conta) e o **site do projeto** (uma pasta dentro do repositório, um por repositório).

Dois fatos que valem registrar: **o Pages não roda código de servidor** (só arquivos estáticos, sem PHP, Ruby ou Python) e **o site fica público na internet mesmo com repositório privado**, se o plano permitir.

Para ativar: Settings → Pages, escolha a origem da publicação e o arquivo de entrada (`index.html`, `index.md` ou `README.md`). Repositórios privados podem exigir plano pago — isso **pode variar**.

## Erros comuns

**Subir senha ou token.** O `git add .` pega tudo da pasta, inclusive um `.env` com credenciais. Crie o `.gitignore` antes do primeiro commit. E se o segredo já foi enviado: apagar o arquivo não resolve, porque ele fica no histórico — troque a senha ou o token.

**Confundir Git com GitHub.** Commit não sobe arquivo para a internet; quem sobe é o push. Erro comum é rodar `git push` sem configurar o remoto. GitHub é a plataforma; Git é o programa instalado no computador.

**Não ler o README.** O README e a aba Issues é onde estão as instruções de instalação e as respostas para dúvidas já feitas. Antes de perguntar, leia.

## Checklist final

- [ ] Conta no GitHub criada com e-mail que você usa
- [ ] Verificação em duas etapas com aplicativo de código
- [ ] Códigos de recuperação guardados em local seguro
- [ ] Repositório criado com nome e visibilidade certos
- [ ] README escrito com o objetivo e o uso
- [ ] .gitignore criado antes do primeiro commit
- [ ] Primeiro commit feito pela web
- [ ] Git ou GitHub Desktop instalado e repositório clonado
- [ ] Ciclo add → commit → push executado uma vez
- [ ] GitHub Pages avaliado como próximo passo

## Perguntas frequentes

### Preciso instalar alguma coisa para usar o GitHub?

Não. Dá para criar repositório, editar arquivos, fazer commit, abrir issue e configurar Pages pelo navegador. Instalar Git ou GitHub Desktop só é necessário para histórico, branches e merges.

### GitHub Desktop ou Git: qual escolher?

GitHub Desktop se você quer interface gráfica e não quer decorar comandos — roda em Windows e macOS. Git se você quer linha de comando: funciona nos três sistemas, como nos exemplos da documentação oficial. Dá para migrar do Desktop para o terminal depois: o repositório é o mesmo.

### Um repositório público pode ser tornado privado depois?

Sim, nas configurações do repositório. Mas há consequências: os forks públicos que já existiam continuam públicos, e as estrelas e os observadores são apagados. Se o projeto ainda está cru, deixe privado desde o começo.
