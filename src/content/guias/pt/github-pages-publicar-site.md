---
title: 'GitHub Pages: como hospedar um site no GitHub de graça (sem servidor)'
description: 'Guia prático para publicar um site estático no GitHub Pages: repositório, branch ou pasta /docs, GitHub Actions, domínio próprio, HTTPS, limites do plano gratuito e erros comuns.'
pillar: github
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'GitHub Docs — Sobre o GitHub Pages'
    url: 'https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages'
  - name: 'GitHub Docs — Configurando a fonte de publicação do GitHub Pages'
    url: 'https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site'
  - name: 'GitHub Docs — Gerenciando um domínio personalizado para o GitHub Pages'
    url: 'https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site'
  - name: 'GitHub Docs — Limites do GitHub Pages'
    url: 'https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits'
---

Publicar um site não exige servidor próprio. Com o GitHub Pages, o repositório vira a hospedagem: você envia os arquivos, o GitHub constrói e publica o resultado.

Este guia mostra o caminho do repositório vazio até o endereço no ar.

## O que é o GitHub Pages

O GitHub Pages é um **serviço de hospedagem de site estático** do GitHub. Ele lê arquivos HTML, CSS e JavaScript de um repositório, opcionalmente roda uma etapa de build e publica o site.

Dois tipos:

- **Site de usuário ou organização:** o repositório se chama `<usuario>.github.io` e cada conta pode ter **no máximo um** site assim, em `https://<usuario>.github.io`.
- **Site de projeto:** usa um repositório comum, e o endereço termina com o nome do repositório, como `https://<usuario>.github.io/meu-site`.

## Pages e hospedagem com backend

**O GitHub Pages não roda código no servidor.** Ele serve arquivos que já existem, e o que muda na tela acontece no computador do visitante.

Uma hospedagem com backend executa código e consulta banco de dados. Formulário que grava dados, painel com login ou API exigem backend. O Pages **não aceita PHP, Ruby ou Python** e desaconselha **transações sensíveis**, como envio de senhas.

Na prática: blog, portfólio e documentação — resolve. Área logada, cobrança ou loja — procure outra hospedagem.

## Criando o repositório e ativando o Pages

1. Crie o repositório. No plano **GitHub Free**, ele precisa ser **público** para usar o Pages.
2. Envie os arquivos, com `index.html` (ou `index.md`, ou `README.md`) **no nível mais alto** da pasta de publicação.
3. Vá em **Settings** → **Pages** → **Build and deployment**, escolha a fonte de publicação e clique em **Save**.
4. Volte em **Settings** → **Pages** e clique em **Visit site**.

**A publicação pode levar até 10 minutos** depois do envio dos arquivos.

## Escolhendo a fonte de publicação

### Branch: da raiz ou da pasta /docs

Na opção **Deploy from a branch**, você escolhe a branch e a pasta de origem:

- **`/` (raiz):** os arquivos do site ficam na raiz do repositório.
- **`/docs`:** os arquivos ficam em uma subpasta chamada `docs`.

A branch pode ser a `main` ou a branch padrão; envios para ela republicam o site. **O arquivo de entrada precisa ficar no topo da pasta escolhida**, em minúsculas — fora do lugar, o resultado é um 404.

Publicando por branch, o GitHub usa o **Jekyll** por padrão. Com outro gerador — Astro, Hugo, Eleventy — crie um arquivo vazio `.nojekyll` na raiz da pasta de publicação e gere o site localmente, ou use o Actions.

### GitHub Actions

O **GitHub Actions** permite usar outro gerador e publicar sem commitar os arquivos gerados.

O fluxo: um gatilho dispara a cada envio para a branch padrão; o workflow constrói o site, empacota o resultado com `actions/upload-pages-artifact` e publica com `actions/deploy-pages`. O ambiente `github-pages` é criado automaticamente; vale **restringir a publicação à branch padrão**.

Detalhe importante: **commits feitos pelo próprio Actions com `GITHUB_TOKEN` não disparam a publicação**, evitando um ciclo infinito de builds.

## Domínio padrão e domínio próprio

Por padrão, o site sai em `https://<usuario>.github.io` ou `https://<usuario>.github.io/<repositorio>`. Não custa nada e já vem com HTTPS.

Para usar domínio próprio, a ordem importa:

1. **No GitHub:** em **Settings** → **Pages**, preencha **Custom domain** e clique em **Save**.
2. **No provedor de DNS:** aponte o domínio para o GitHub.

- **Subdomínio** (`www.seusite.com.br`): registro **CNAME** apontando para `<usuario>.github.io`.
- **Domínio raiz** (`seusite.com.br`): registros **A**, **ALIAS** ou **ANAME** — a documentação traz os IP oficiais.

A mudança de DNS pode levar **até 24 horas**; nesse intervalo o site pode ficar instável.

Dois avisos: o CNAME aponta sempre para `<usuario>.github.io`, **sem o nome do repositório**; e **não use registros curinga** (`*.seusite.com.br`), que abrem risco de alguém tomar posse do seu subdomínio. Verifique o domínio no GitHub antes.

## HTTPS

Todos os sites do Pages suportam HTTPS, inclusive os de domínio próprio. Sites criados depois de 15 de junho de 2016 em endereços `github.io` já vêm por HTTPS.

Para forçar a versão segura, ative **Enforce HTTPS** em **Settings** → **Pages**. A opção pode levar **até 24 horas** para aparecer depois de configurar o domínio, porque o GitHub verifica o DNS antes de emitir o certificado.

Se o HTML aponta imagens, CSS ou JavaScript por `http://`, você cria **conteúdo misto** (mixed content) e o navegador pode bloquear esses arquivos. Use `https://` em tudo.

**HTTPS protege o transporte, não o conteúdo:** o que está no repositório continua visível no código-fonte da página.

## Limites do plano gratuito

No **GitHub Free**, o Pages funciona em repositórios **públicos**. Planos pagos (Pro e Team) ampliam para repositórios privados, e publicar de forma **privada** exige GitHub Enterprise Cloud com conta de organização. Preços e recursos **podem variar**.

Limites de uso, segundo a documentação:

- **Um site de usuário ou organização** por conta.
- **Repositório de origem:** 1 GB é o limite recomendado; **site publicado:** no máximo 1 GB.
- **Publicação:** é interrompida se passar de 10 minutos.
- **Banda:** limite flexível de 100 GB por mês.
- **Builds:** limite flexível de 10 builds por hora — **não se aplica** com workflow próprio do Actions.
- **Acima da cota:** o GitHub pode pedir para reduzir o impacto do site ou usar uma CDN.

O Pages **não é indicado para negócio online, loja virtual ou SaaS**.

## Erros comuns

**O site mostra 404.** A causa mais frequente é a falta do arquivo de entrada. Verifique se existe `index.html` **no topo** da pasta de publicação, em minúsculas. Com domínio próprio, confira o DNS. Se o site é privado, limpe o cache do navegador.

**Erro "Missing docs folder".** Você escolheu `/docs` como origem, mas a pasta `docs` não existe na raiz da branch. Crie a pasta, reverta a remoção ou troque a origem.

**O build falha.** O log fica na aba **Actions**. Causas comuns: erro de sintaxe no `_config.yml` (espaços em vez de tabulações, um espaço depois dos dois-pontos), plugin de Jekyll não suportado, nome de arquivo com dois-pontos, repositório acima do limite.

**O site não atualiza.** Por branch, a documentação pede que alguém com permissão de administrador e e-mail verificado envie as mudanças. Por Actions, é preciso rodar o workflow de novo.

## Segurança: o que nunca publicar

Um site publicado é público na internet, **mesmo que o repositório seja privado** — inclusive o histórico de commits.

- **Nenhum segredo no código.** Chaves de API, senhas e tokens não entram no repositório. Use o `.gitignore` para barrar `.env`.
- **Nada de dado pessoal.** Documentos, dados de clientes, logs: fora.
- **Segredos de workflow no lugar certo.** No Actions, credenciais vão em **Secrets** do repositório, nunca no arquivo do workflow.
- **Atenção ao histórico.** Um arquivo removido no commit seguinte continua no histórico.

Para apertar a segurança da conta, veja nosso [guia de segurança no GitHub](/guias/github-seguranca-2fa-chaves/).

## Checklist final

- [ ] Repositório criado e público (ou plano pago, para repositório privado)
- [ ] `index.html` no topo da pasta de publicação
- [ ] Fonte definida: branch + `/` ou `/docs`, ou GitHub Actions
- [ ] Site publicado, HTTPS ativo e **Enforce HTTPS** ligado
- [ ] Links e imagens com `https://` ou caminho relativo
- [ ] Nenhum segredo, `.env` ou dado pessoal no repositório
- [ ] Registros de DNS conferidos, se usar domínio próprio
- [ ] Verificação em duas etapas ativada na conta

## Perguntas frequentes

### O GitHub Pages serve meu site com HTTPS sem eu configurar nada?

Sim. Sites criados depois de 15 de junho de 2016 em endereços `github.io` já são servidos por HTTPS. O **Enforce HTTPS** redireciona quem digita `http://` para a versão segura. Em domínio próprio, o certificado sai automático, mas a opção pode demorar até 24 horas para aparecer.

### Posso usar um repositório privado?

Depende do plano. No **GitHub Free**, o Pages só funciona com repositório **público**. Com **GitHub Pro** ou **Team**, funciona em repositórios privados. Publicar de forma privada, visível só para quem está logado, exige **GitHub Enterprise Cloud** com conta de organização. E lembre-se: **o site publicado é público**, mesmo com repositório privado.

### Preciso pagar alguma coisa para publicar?

No **GitHub Free**, não há cobrança pelo Pages em repositórios públicos. O custo aparece em outros pontos: plano pago para repositório privado, excedente de uso do GitHub Actions em repositórios privados e, se quiser, o próprio domínio. Atenção ao uso previsto: a documentação desaconselha GitHub Pages para loja virtual ou SaaS.
