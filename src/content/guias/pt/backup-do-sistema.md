---
title: 'Backup do sistema: como não perder seus arquivos'
description: 'Guia prático de backup em Windows, Linux, Android e iPhone: a regra 3-2-1, a diferença entre backup e sincronização, onde copiar, como criptografar e como testar a restauração.'
pillar: sistemas
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'Microsoft Support — Backup e restauração com o Histórico de Arquivos'
    url: 'https://support.microsoft.com/pt-br/windows/backup-and-restore-with-file-history-7bf065bf-f1ea-0a78-c1cf-7dcf51cc8bfc'
  - name: 'Apple Support — Métodos de backup do iPhone ou iPad'
    url: 'https://support.apple.com/pt-br/108771'
  - name: 'Ubuntu — Manual do Timeshift'
    url: 'https://manpages.ubuntu.com/manpages/noble/man1/timeshift.1.html'
  - name: 'rsync — página de manual'
    url: 'https://man7.org/linux/man-pages/man1/rsync.1.html'
---

Perder um arquivo é banal. Perder anos de trabalho, fotos e documentos de uma vez é uma das piores respostas que a tecnologia pode dar. A boa notícia: quase toda perda tem prevenção simples.

Este guia mostra como montar um backup que você não precisa lembrar todo dia: o que copiar, para onde e como conferir que está funcionando. Vale para Windows, Linux, Android e iPhone. Os menus mudam entre versões; o texto avisa quando isso pesa.

## Backup não é sincronização

Um backup é uma cópia guardada para restaurar. Uma sincronização mantém dois lugares iguais: o que você salva em um aparece no outro — e o que você apaga, apaga nos dois.

Essa diferença decide tudo. Apagou um arquivo por engano em uma pasta sincronizada? Ele some de todos os lugares ao mesmo tempo. O computador foi infectado por ransomware? Os dados criptografados também sobem para a nuvem junto.

**Sincronização é conforto. Backup é segurança.** Não conte a sincronização como cópia de segurança.

## A regra 3-2-1

Três regras resolvem o problema:

- **3 cópias** dos seus dados — o original conta como uma.
- **2 meios diferentes** — computador e HD externo. O mesmo disco externo não vale como duas cópias.
- **1 cópia fora do local** — na nuvem ou em outro endereço.

Na prática: nuvem para o importante, HD externo desconectado, o resto aceito como cópia de trabalho.

## O que salvar (e o que dá para refazer)

Priorize o que não tem como recriar:

- **Documentos e trabalho**: contratos, notas, planilhas, projetos em andamento.
- **Fotos e vídeos** que ainda não estão na nuvem.
- **Configurações e contas**: e-mail, favoritos do navegador.
- **O que está instalado e como estava configurado**.
- **Senhas**: exporte o arquivo do seu gerenciador de senhas e guarde criptografado, em outro lugar. Sem ele, a conta inacessível pode sumir com o aparelho.

## Windows: arquivos, nuvem e imagem do sistema

**Arquivos — Histórico de Arquivos.** No Painel de Controle: Sistema e Segurança → *Salvar cópias dos seus arquivos com o Histórico de Arquivos*. Conecte um HD externo (ou uma pasta de rede), ative e escolha o destino. Por padrão ele copia as Bibliotecas: Documentos, Imagens, Vídeos, Músicas e Área de Trabalho.

O Histórico de Arquivos guarda **versões**, não só a última. Para recuperar, no Explorador de Arquivos: botão direito na pasta → *Restaurar versões anteriores* e escolha a data.

**Nuvem — OneDrive.** No Windows 11, o OneDrive pode enviar Documentos, Área de Trabalho e Imagens para a nuvem. É sincronização: protege contra falha do HD, mas exclusões se propagam.

**Sistema — imagem do sistema.** No Painel de Controle, "Cópia de backup e restauração (Windows 7)" → *Criar uma imagem do sistema*. Guarda o Windows instalado, os programas e as configurações. Os caminhos variam conforme a versão.

## Linux: Timeshift para o sistema, rsync ou Déjà Dup para os arquivos

**Sistema — Timeshift.** Cria pontos de restauração do sistema (usando rsync ou BTRFS). Instale pelo Ubuntu Software ou com `sudo apt install timeshift` e crie um ponto antes de uma atualização grande. A restauração usa um USB inicializável do Ubuntu: sistema quebrado, sozinho, não se recupera.

**Arquivos — Déjà Dup ou rsync.** O Déjà Dup (o aplicativo *Backups*, já instalado no Ubuntu) tem interface gráfica: escolha pastas, destino e criptografia. Na linha de comando, o rsync já vem instalado:

```bash
rsync -a --progress ~/Documentos/ /media/seu-usuario/HD/documentos/
```

A barra final copia o **conteúdo** da pasta; sem ela, copia a pasta inteira. Cuidado com `--delete`: ela apaga no destino o que foi removido na origem.

**Configurações — dotfiles.** Os arquivos ocultos da sua pasta guardam a configuração de quase tudo: `~/.bashrc`, `~/.config`, `~/.gitconfig`, `~/.ssh`. Copie essa pasta no backup. **Nunca versione chaves ou senhas em um repositório git sem criptografar.**

## Celular: Android e iPhone

**Android.** Ative o backup do Google (Configurações → Contas → Google → Gerenciar sua conta → Backup; os nomes variam) e o backup do Google Fotos (no app Fotos → seu perfil → *Armazenamento*). O backup do WhatsApp é separado: fica no app, em Configurações → Conversas → Backup.

**iPhone.** Ajustes → [seu nome] → iCloud → Backup do iCloud → *Fazer Backup Agora*, ou ative o backup automático por Wi-Fi. O backup no iCloud é sempre criptografado pela Apple; o backup feito no computador só fica criptografado se você ativar essa opção — o sistema avisa e pede uma senha.

**Na prática:** uma vez por semana, conecte no Wi-Fi de casa e faça o backup manualmente.

## HD externo e nuvem: as duas metades

Os dois servem para lugares diferentes:

- **HD externo**: cópia completa, grande, rápida e sob seu controle. Use exFAT se o disco for aberto no Windows e no Linux.
- **Nuvem**: cópia fora da sua casa, acessível de qualquer aparelho, com histórico de versões na maioria dos serviços. Tem custo mensal e limite de espaço.

Um plano que funciona: **nuvem para o que não pode ser perdido** e **HD externo para o volume grande**.

## Criptografia: proteger o backup sem perder o acesso

Criptografar o backup protege o disco de quem encontra ou rouba. No Windows, use o BitLocker (edições Pro e Enterprise; na Home existe a Criptografia de Dispositivo) ou o VeraCrypt, que cria um contêiner criptografado no HD externo. No Ubuntu, o instalador oferece cifrar a pasta pessoal com LUKS, e o Déjà Dup criptografa o backup com senha.

Dois cuidados obrigatórios:

- **A chave de recuperação do BitLocker fica fora do computador.** Imprima e guarde em lugar seguro: se ela sumir com a máquina, o disco não abre.
- **Senha esquecida é arquivo perdido.** Guarde a senha do backup no gerenciador de senhas — nunca no mesmo disco do backup.

## Ransomware: a cópia offline que salva

Ransomware criptografa seus arquivos e cobra para liberar. A defesa mais forte não é o antivírus: é ter uma cópia que o malware não alcança.

- **Mantenha uma cópia desconectada.** O HD externo fica guardado quando não está em uso.
- **Nunca conecte HD de terceiros.** É uma das formas mais comuns de entrada.
- **Deixe a proteção contra adulteração ligada** no Windows (o caminho pode variar).
- **Não pague achando que resolve.** O pagamento não garante a devolução dos arquivos.

## Testar a restauração: o passo que todo mundo pula

Backup não testado é uma hipótese. Uma vez por mês, pegue um arquivo qualquer e restaure de verdade: baixe da nuvem, copie do HD, restaure pelo Histórico de Arquivos. Abra e confira.

Três coisas que valem verificar:

- **O backup roda mesmo?** Olhe a data e o tamanho do último arquivo gerado. Um backup que falha há meses parece backup, mas não é.
- **Dá para reinstalar do zero?** Se nunca testou a imagem do sistema ou a restauração do Timeshift, não sabe se a cópia serve.
- **A senha funciona?** Se o backup está criptografado, teste abrir com a chave guardada: uma chave que você não consegue digitar é uma chave que você não tem.

## Checklist final

- [ ] Regra 3-2-1: original mais duas cópias, em dois meios, uma fora do local
- [ ] Backup dos arquivos configurado (Histórico de Arquivos no Windows, Déjà Dup ou rsync no Linux)
- [ ] Imagem do sistema ou ponto de restauração do Timeshift criado
- [ ] Backup do celular ativado e feito nesta semana
- [ ] Backup de conversas do WhatsApp configurado
- [ ] Gerenciador de senhas exportado e o arquivo guardado criptografado
- [ ] HD externo desconectado e guardado entre os backups
- [ ] Documentos importantes copiados para a nuvem
- [ ] Chave de recuperação (ou senha) guardada fora do dispositivo
- [ ] Um arquivo restaurado e aberto com sucesso neste mês

## Perguntas frequentes

### Sincronização e backup são a mesma coisa?

Não. Na sincronização, o que você apaga ou modifica se repete no outro lugar. No backup, existe uma cópia guardada para restaurar. Por isso, um arquivo apagado por engano em uma pasta sincronizada pode ser perdido em todos os lugares de uma vez.

### De quanto em quanto tempo devo fazer backup?

Depende do que você perde ao perder. Para documentos de trabalho, uma cópia automática diária resolve. Para fotos e conversas, o semanal já evita a maior parte do prejuízo. O que não pode faltar é a cópia desconectada e o teste de restauração.

### Se eu esquecer a senha do backup criptografado, consigo recuperar os arquivos?

Não. Não existe recuperação para senha de backup criptografado — nem pela nuvem, nem pelo suporte. A senha precisa estar guardada em outro lugar, e a chave de recuperação do BitLocker, em mídia separada do computador.

Faça o backup uma vez, revise a cada poucos meses e, no primeiro teste, restaure um arquivo de verdade. A cópia que você já testou é a que vale.
