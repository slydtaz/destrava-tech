---
title: 'GitHub seguro: 2FA, chave SSH, token de acesso e proteção contra segredos'
description: 'Passo a passo para ativar a verificação em duas etapas, guardar códigos de recuperação, criar chave SSH ed25519, gerar token de acesso pessoal com permissão mínima e agir se um segredo vazar.'
pillar: github
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'GitHub Docs — Configurar a autenticação de dois fatores'
    url: 'https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication'
  - name: 'GitHub Docs — Gerar uma nova chave SSH e adicioná-la ao agente ssh'
    url: 'https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent'
  - name: 'GitHub Docs — Gerenciar seus tokens de acesso pessoal'
    url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens'
  - name: 'GitHub Docs — Remover dados sensíveis de um repositório'
    url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository'
---

Uma conta do GitHub não é só um lugar para guardar código: ela dá acesso a repositórios privados, às chaves de API do seu trabalho e ao histórico do projeto. A maior parte das invasões nessa conta não vem de um ataque elaborado, mas de uma senha vazada, de um token esquecido em um arquivo e de um código de verificação digitado na hora errada.

Este guia mostra o caminho: ativar a 2FA, criar uma chave SSH, gerar um token com permissão mínima e agir quando um segredo escapa. **O objetivo é fechar as portas que ficam abertas por descuido.**

## 1. Ative a verificação em duas etapas (TOTP)

O GitHub permite 2FA por aplicativo TOTP, SMS, chave de segurança e passkey. A documentação oficial **recomenda o aplicativo TOTP**, porque o SMS é mais fácil de interceptar.

**Onde fica:** foto de perfil → **Settings** → **Access** → **Password and authentication** → **Two-factor authentication** → **Enable two-factor authentication**.

Escaneie o QR code com o aplicativo. Sem câmera, clique em **setup key** e digite o segredo à mão. O app gera um código de seis dígitos a cada 30 segundos.

**Não é opção:** deixar o SMS como método principal. Use o app e, se puder, adicione uma chave de segurança física ou uma passkey — o GitHub só aceita registrar esses dois depois que a 2FA por TOTP ou SMS está ativa.

## 2. Guarde os códigos de recuperação

Ao ativar a 2FA, o GitHub oferece baixar os códigos de recuperação. O arquivo costuma se chamar `github-recovery-codes.txt` e cada código funciona uma vez.

**Guarde em dois lugares:** um registro no gerenciador de senhas e uma cópia impressa ou offline. Sem eles, perder o celular e o computador ao mesmo tempo joga a conta para a análise do suporte, que pode levar dias. Cada código usado é gasto: gere um conjunto novo.

**Código de recuperação não substitui a 2FA:** é a saída de emergência.

## 3. Crie a chave SSH ed25519

SSH autentica o Git sem digitar senha e sem guardar token. A chave privada fica na máquina; a pública vai para o GitHub.

Abra o terminal (no Windows, use o Git Bash) e rode:

```shell
ssh-keygen -t ed25519 -C "seu_email@exemplo.com"
```

Pressione Enter para aceitar o local padrão. O comando cria `id_ed25519` (privada) e `id_ed25519.pub` (pública) na pasta `.ssh`.

**Defina uma senha (passphrase) quando o comando pedir.** Isso impede quem tiver acesso ao computador de usar a chave sem perguntar nada.

Copie a chave pública: `clip < ~/.ssh/id_ed25519.pub` (no macOS, `pbcopy`).

**Onde fica:** **Settings** → **SSH and GPG keys** → **New SSH key**. Título descritivo ("Notebook pessoal"), tipo **Authentication** e a chave pública colada. **Só a pública vai para o GitHub; a privada jamais sai do seu computador.**

Teste a conexão:

```shell
ssh -T git@github.com
```

Se a resposta trouxer seu nome de usuário e o aviso de que o GitHub não oferece shell, funcionou. Permissão negada costuma significar que a chave não foi adicionada ou que o repositório ainda usa HTTPS.

## 4. Token de acesso pessoal fine-grained

O token substitui a senha na API e na linha de comando. O GitHub mantém dois tipos: o **clássico**, que alcança todos os repositórios que você acessa, e o **fine-grained**, que permite escolher repositórios e permissões ponto a ponto. **A recomendação do GitHub é o fine-grained.**

**Onde fica:** **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.

- **Token name:** um nome que diga para que serve. Um token por finalidade facilita revogar.
- **Expiration:** escolha uma data. Token sem expiração é dívida de segurança.
- **Repository access:** marque **Only select repositories** e o que for necessário.
- **Permissions:** o mínimo. `Contents: read` para ler; `Contents: write` só se o script envia commits.

O token aparece uma única vez: **não pode ser recuperado depois.** O limite é de 50 tokens fine-grained por conta. Prefira o **GitHub CLI** (`gh auth login`) no dia a dia.

## 5. Onde guardar: gerenciador de senhas

Chave privada, token e códigos de recuperação são credenciais como qualquer senha. O lugar certo é o gerenciador de senhas, com um registro para cada item: **a senha do GitHub**, **a chave SSH ed25519**, **o token de acesso pessoal** (com a validade anotada, para renovar) e **os códigos de recuperação**, em registro separado, com senha mestra forte.

## 6. .env e segredo não entram no repositório

O erro clássico é criar um `.env` com as chaves do projeto e rodar `git add .`. O arquivo sobe, o histórico guarda e quem clonar enxerga tudo.

Use um `.gitignore` na raiz do projeto e versione esse arquivo, para que a regra valha para todo mundo:

```gitignore
.env
.env.*
!.env.example
secrets/
*.pem
```

O `.env.example` é o modelo com as chaves **vazias**: vai para o repositório como documentação.

**Atenção:** se o arquivo já está versionado, adicionar a regra não resolve. Tire do rastreamento com `git rm --cached .env` e commite a mudança. Para conferir o que vai subir, use `git diff --cached`.

## 7. Secret scanning e push protection

O **secret scanning** procura credenciais no histórico do repositório, em todas as branches, e gera alerta quando encontra. Em repositórios públicos roda automaticamente; em privados, depende do **GitHub Secret Protection**.

O **push protection** é a barreira na frente: em vez de avisar depois, ele **bloqueia o push** quando detecta um segredo. Vai em **Settings** → **Security and quality** → área de proteção de segredos. Os nomes das abas **podem variar** conforme o plano.

No GitHub.com, o bloqueio em **repositórios públicos** vem ativado por padrão; no repositório, exige configuração.

Se um push for bloqueado, **não siga o bypass às cegas**: a mensagem mostra o arquivo e o padrão detectado. Quase sempre é valor de exemplo ou segredo de teste: troque por um placeholder.

## 8. Se um segredo vazou

A ordem importa. **Revogar e trocar o segredo corta o acesso de quem pegou o valor.** Reescrever o histórico do Git é o trabalho pesado, e a documentação do GitHub avisa que quase sempre é desnecessário após a revogação.

1. **Revogue o token.** Em **Settings** → **Developer settings** → **Personal access tokens**, localize o token e use **Delete**. Token achado em repositório ou gist público também é revogado pelo GitHub — e segredo exposto em repositório público é comprometido.
2. **Troque a credencial na origem.** Gere uma chave nova no painel do provedor. O token do GitHub é só uma porta; a chave original também precisa morrer.
3. **Revogue as demais credenciais** do mesmo arquivo e confira o log de segurança.
4. **Limpe o histórico**, se ainda fizer sentido, com `git-filter-repo`. Os efeitos colaterais: hashes mudam, pull requests antigos perdem o diff e clones antigos precisam reclonar.
5. **Reforce a base:** `.gitignore` atualizado, variáveis de ambiente no servidor, nada de segredo no código.

## Checklist final

- [ ] 2FA com app TOTP, mais passkey ou chave de segurança
- [ ] Códigos de recuperação guardados em dois lugares
- [ ] Chave SSH ed25519 com passphrase e conexão testada
- [ ] Token fine-grained com expiração e permissão mínima
- [ ] Chave privada, token e códigos no gerenciador de senhas
- [ ] `.gitignore` versionado com `.env` e arquivos de chave
- [ ] Secret scanning e push protection revisados
- [ ] Variáveis de ambiente no lugar de segredo no código

## Perguntas frequentes

### Perdi o celular com o app TOTP. E agora?

Use um código de recuperação: na tela de login, em **More options**, escolha **2FA recovery code** e digite um dos códigos guardados. Sem a senha, o caminho passa por recuperação de conta, resolvida pelo suporte do GitHub em análise manual. Passkey ou chave de segurança evitam esse cenário.

### Posso revogar o token e deixar o histórico?

Na maioria dos casos, sim. **Revogar e trocar o segredo já corta o acesso de quem vazou o valor.** Reescrever o histórico só é necessário para dados que não podem ser revogados, como dados pessoais. Forks e clones antigos podem manter o conteúdo acessível.

### Push protection bloqueou um push legítimo?

A mensagem do bloqueio indica o arquivo e o padrão detectado. Se for mesmo um segredo, remova do código e use variável de ambiente. Se for falso positivo, como um valor de teste, você pode subir usando o motivo de bypass — o GitHub registra isso em um alerta e no log de auditoria.
