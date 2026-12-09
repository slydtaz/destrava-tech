---
title: 'Windows 11: primeiros passos para deixar o PC seguro e previsível'
description: 'Guia de configuração inicial do Windows 11: atualizar o sistema, conta local ou Microsoft, Windows Update, Defender, firewall, telemetria, criptografia, armazenamento, backup, desinstalação de apps e atalhos.'
pillar: sistemas
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'Microsoft — Especificações e requisitos do Windows 11'
    url: 'https://www.microsoft.com/pt-br/windows/windows-11-specifications'
  - name: 'Microsoft Support — Dicas para melhorar o desempenho do PC no Windows'
    url: 'https://support.microsoft.com/pt-br/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows'
  - name: 'Microsoft Support — Diagnóstico, comentários e privacidade no Windows'
    url: 'https://support.microsoft.com/pt-br/windows/privacy/diagnostics-feedback-and-privacy-in-windows'
  - name: 'Microsoft Support — Criptografia do dispositivo no Windows'
    url: 'https://support.microsoft.com/pt-br/windows/security/encryption/device-encryption-in-windows'
---

Um Windows 11 recém-instalado vem com escolhas feitas por outros: conta sincronizada, telemetria ligada, disco sem criptografia e atualizações que reiniciam o PC na hora errada. A ordem dos ajustes importa. Veja como deixar o computador previsível e seguro.

## Antes de começar

- **Windows 10 parou de receber Updates.** O suporte acabou em 14 de outubro de 2025. O PC continua funcionando, mas para de receber correções.
- **Confira a elegibilidade.** Exigidos: TPM 2.0, UEFI com Inicialização Segura, 4 GB de memória e 64 GB de armazenamento. O app **Verificação de Integridade do PC** diz se o aparelho passa.
- **Copie o que importa antes.** Passo a passo no [guia de backup do sistema](/guias/backup-do-sistema/).

## 1. Instalar e atualizar

A atualização para o Windows 11 chega pelo Windows Update quando o aparelho é compatível.

Depois de atualizar, **reinicie e volte ao Windows Update até ver "Você está atualizado"**. Vale olhar **Windows Update → Opções avançadas → Atualizações opcionais**, onde ficam drivers novos não obrigatórios.

**Nunca instale driver de site de download de driver**: o fabricante do PC e a Microsoft são as fontes confiáveis.

## 2. Conta Microsoft ou conta local

A Microsoft recomenda a conta Microsoft.

- **Conta Microsoft** (e-mail e senha): arquivos e configurações sincronizam entre aparelhos, o OneDrive fica integrado e o Backup do Windows fica disponível. É onde fica a chave de recuperação do BitLocker.
- **Conta local** (senha só neste PC): nada vai para a nuvem da Microsoft. Em troca, **você é a única cópia da senha** — sem disco de redefinição, ela não tem recuperação.

Na edição Home, a configuração inicial exige internet e conta Microsoft. Nas demais, a troca entre os tipos está em Configurações → Contas → Suas informações. **Para o uso comum, conta Microsoft é mais simples.**

## 3. Windows Update sem susto

Não dá para desativar as atualizações de vez: elas protegem o aparelho. Dá para adiar.

- **Pausar atualizações** (Configurações → Windows Update): adia os downloads até uma data à sua escolha, no máximo 35 dias.
- **Horário ativo** (Opções avançadas): define quando você usa o PC, para o Windows não reiniciar no meio do trabalho.
- **Agendar a reinicialização**: escolhe o horário do reinício.

Depois da pausa, as atualizações voltam sozinhas. Empurrar a pausa para sempre leva a um PC lento e sem correções.

## 4. Segurança do Windows: Defender e firewall

O **Segurança do Windows** já vem com o sistema e reúne antivírus, firewall e controle de aplicativos.

**Antivírus.** O Microsoft Defender Antivírus é integrado, gratuito e vem ativo. **Não instale um segundo antivírus em tempo real**: a Microsoft avisa que dois produtos ao mesmo tempo atrapalham o desempenho e provocam erro na instalação.

**Firewall.** Está ligado por padrão, com três perfis: domínio, rede privada e rede pública. Se um programa não funciona por causa do firewall, **libere aquele programa** em vez de desligar o firewall inteiro.

## 5. Privacidade e telemetria

O Windows coleta dados de diagnóstico para corrigir problemas. A escolha é sobre **quanto** enviar.

Em **Configurações → Privacidade e segurança → Diagnóstico e comentários**:

- **Dados de diagnóstico Obrigatórios**: o mínimo para manter o aparelho seguro. É o padrão.
- **Opcionais**: detalhes a mais, como atividade de aplicativos e, às vezes, os sites visitados.
- **Experiências personalizadas**: controla dicas, anúncios e recomendações.
- **Excluir dados de diagnóstico**: apaga o que já foi enviado.

Desligar o envio opcional não deixa o PC desprotegido — o nível obrigatório continua valendo. **Vale revisão periódica.**

## 6. Criptografia do disco

Sem criptografia, quem roubar o notebook pode retirar o disco e ler tudo.

- **BitLocker**: nas edições Pro, Enterprise e Education. Criptografa a unidade do sistema e unidades de dados.
- **Criptografia de Dispositivo**: mais simples e disponível também no Windows Home. Ative em **Configurações → Privacidade e segurança → Criptografia do dispositivo**.

A Criptografia de Dispositivo já vem ativa com conta Microsoft. **Com conta local, não é ativada automaticamente.**

O ponto crítico é a **chave de recuperação**: uma senha numérica de 48 dígitos. Sem ela, uma mudança de hardware pode deixar o disco inacessível. **Guarde a chave fora do computador** — impressão, gerenciador de senhas, e-mail seguro. Ela não cobre pen drives.

## 7. Sensor de Armazenamento

Disco cheio deixa o PC lento e pode até impedir atualizações.

Em **Configurações → Sistema → Armazenamento do Sistema → Sensor de Armazenamento** você liga a limpeza automática de temporários e arquivos da Lixeira. O recurso pode já estar ativo; se não, ative e escolha a frequência.

Dois limites:

- Ele age **só na unidade do sistema** (normalmente C:).
- Ele **não mexe** na Transferências nem no OneDrive por padrão. Se configurar, os arquivos da Transferências serão apagados depois de alguns dias.

Arquivos do OneDrive sem uso viram "apenas online" a partir de 30 dias no Windows 11 22H2 em diante: continuam na nuvem.

## 8. OneDrive e backup: são coisas diferentes

O OneDrive **sincroniza**: o que você apaga, apaga nos dois lugares. **Não é backup.**

Duas ferramentas fazem backup de verdade:

- **Histórico de Arquivos**: salva cópias das bibliotecas (Documentos, Imagens, Vídeos, Músicas, Área de Trabalho) num disco externo ou pasta de rede, guardando **versões anteriores**. Ative pelo Painel de Controle → Sistema e Segurança.
- **Backup do Windows**: envia suas pastas para o OneDrive e salva temas, configurações e aplicativos. **Exige conta Microsoft.**

O plano: OneDrive para o que você abre em todo lugar, Histórico de Arquivos para uma cópia fora do PC.

## 9. Desinstalar aplicativos sem quebrar o sistema

Em **Configurações → Aplicativos → instalados**, três pontinhos → **Desinstalar**.

- **Edge e Microsoft Store não podem ser desinstalados** pelo método comum. Não force: forçar pode deixar o sistema quebrado.
- **Não mexa em aplicativos do sistema por curiosidade.** Remover por linha de comando pode tirar peças que o Windows usa.
- **Crie um ponto de restauração antes:** Configurações → Sistema → Recuperação → Inicialização avançada.
- **Desinstalar antivírus de terceiros** é tranquilo: o Defender é reativado. Driver de impressão ou de vídeo exige reinstalar o driver.

Se você não sabe para que serve, **deixe**.

## 10. Atalhos que economizam minutos

- **Windows + E** — Explorador de Arquivos
- **Windows + I** — Configurações
- **Windows + L** — bloqueia o computador
- **Windows + D** — área de trabalho
- **Windows + X** — menu de opções do sistema
- **Windows + Shift + S** — captura parte da tela
- **Windows + PrtScn** — captura a tela inteira
- **Ctrl + Shift + Esc** — Gerenciador de Tarefas

O histórico da área de transferência (**Windows + V**) precisa ser ativado antes, em Configurações → Sistema → Área de transferência do sistema.

## O que evitar: "otimizadores" e programas milagrosos

A Microsoft mantém uma lista do que ajuda: atualizações, varredura de malware, espaço em disco, desinstalar aplicativos não usados e desativar apps da inicialização.

Fora dessa lista, desconfie:

- **"Limpadores de registro".** A limpeza manual de registro não é recomendada pela Microsoft.
- **"Acelere o PC em um clique"** que promete liberar memória e desfragmentar o SSD como um disco antigo.
- **Atualizadores de driver** de terceiros: o driver vem do fabricante ou do Windows Update.
- **Programas que pedem acesso remoto** ou desligam o Defender e o firewall para "provar" que funcionam.
- **Dois antivírus ao mesmo tempo.**

O **Gerenciador do PC da Microsoft** é o oficial, na Microsoft Store — mas repete o que o Windows já faz.

## Checklist final

- [ ] Windows 11 atualizado ("Você está atualizado")
- [ ] Horário ativo configurado
- [ ] Conta Microsoft ativa, senha no gerenciador
- [ ] Defender Antivírus ativo, sem segundo antivírus
- [ ] Firewall ligado em rede privada e pública
- [ ] Dados de diagnóstico Opcionais desligados
- [ ] Experiências personalizadas desligadas
- [ ] Criptografia ativa e chave guardada fora do PC
- [ ] Sensor de Armazenamento ligado
- [ ] OneDrive sincronizando o que importa
- [ ] Histórico de Arquivos ou Backup do Windows configurado
- [ ] Aplicativos do sistema mantidos

## Perguntas frequentes

### Conta Microsoft ou conta local: qual escolher?

**Conta Microsoft** para a maioria das pessoas: sincroniza configurações entre aparelhos, habilita o OneDrive integrado, o Backup do Windows e o guardado da chave de recuperação do BitLocker. **Conta local** serve se você não quiser o PC ligado a serviços da Microsoft — mas a senha não tem recuperação.

### Posso desinstalar o Microsoft Edge, a Microsoft Store ou o Defender Antivírus?

**Não, nos dois primeiros casos.** O Edge é um componente essencial do Windows e a Microsoft não oferece suporte a desinstalá-lo. A Microsoft Store também não pode ser removida de forma suportada: só volta se você reinstalar o Windows. O Defender só deve ser desligado com outro antivírus ativo.

### Perdi a chave de recuperação do BitLocker. Consigo abrir o disco?

**Não.** A chave é uma senha numérica de 48 dígitos, e sem ela o Windows não destrava a unidade quando detecta mudança de hardware ou acesso não autorizado. Não existe suporte para recuperá-la. Guarde-a fora do computador: em papel, no gerenciador ou em um e-mail só seu.

Monte essa lista uma vez e revise a cada poucos meses. Windows configurado é menos surpresa.
