---
title: 'PowerShell: primeiros passos no terminal do Windows'
description: 'Guia prático de PowerShell no Windows: a diferença para o Prompt de Comando, como abrir, cmdlets essenciais, pipeline, variáveis, ajuda, execução de scripts, ExecutionPolicy e segurança.'
pillar: sistemas
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'Microsoft Learn — Introdução ao PowerShell'
    url: 'https://learn.microsoft.com/pt-br/powershell/scripting/overview'
  - name: 'Microsoft Learn — about_Execution_Policies'
    url: 'https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/about/about_execution_policies'
  - name: 'Microsoft Learn — about_Pipelines'
    url: 'https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/about/about_pipelines'
  - name: 'Microsoft Learn — Get-Help'
    url: 'https://learn.microsoft.com/pt-br/powershell/module/microsoft.powershell.core/get-help'
---

O Prompt de Comando (cmd.exe) está no Windows há décadas. O PowerShell veio depois e não é só o mesmo terminal com outra roupa: além de executar comandos, ele trabalha com **objetos** — dados que têm propriedades — e sabe filtrá-los, ordená-los e mostrá-los em tabela.

Na prática, o PowerShell substitui o Prompt de Comando no dia a dia sem obrigar ninguém a desistir do outro. Os dois convivem no mesmo PC, e o PowerShell ainda executa programas do Windows exatamente como antes.

## PowerShell x Prompt de Comando: o que muda de verdade

Três diferenças explicam quase tudo.

**Objetos em vez de texto.** No `cmd`, cada comando devolve linhas de texto solto. No PowerShell, devolve objetos com nome, tamanho, data. É por isso que dá para filtrar e formatar sem raspar a tela.

**Verbos e substantivos em vez de flags.** Em vez de `dir /w` existe `Get-ChildItem`. Em vez de `copy /y` existe `Copy-Item -Force`. O nome do comando já diz o que ele faz, e os "extras" viram opções com nome legível.

**Dois programas, um nome cada.** `pwsh` abre o PowerShell 7, o atual, que também roda em macOS e Linux. `powershell` abre o Windows PowerShell 5.1, que já vem pronto no Windows. As duas versões convivem no mesmo computador, e **os comandos deste guia funcionam nas duas** — mas recursos novos aparecem primeiro no `pwsh`.

## Como abrir o PowerShell no Windows

- Pesquise "PowerShell" no menu Iniciar e abra **PowerShell**.
- Ou use o Terminal do Windows: **Win + X** e escolha "Terminal (Admin)", que abre Prompt de Comando, PowerShell e cmd lado a lado.
- Já dentro do PowerShell, digite `pwsh` para ir para a versão 7, se ela estiver instalada.

Para instalar a versão 7, que é gratuita e oficial:

```powershell
winget install --id Microsoft.PowerShell --source winget
```

Dois atalhos economizam tempo: **Tab** completa nomes de arquivo e de comando, e **Ctrl + R** recupera comandos que você já digitou.

Dentro da janela, `$PSVersionTable` mostra a versão em uso.

## Os cmdlets essenciais do dia a dia

Cmdlet é como o PowerShell chama os próprios comandos. Todos seguem o padrão **Verbo-Substantivo**.

**Listar o que existe na pasta** — `Get-ChildItem` (apelido `ls`):

```powershell
Get-ChildItem
Get-ChildItem -Filter *.txt
Get-ChildItem -Recurse -Depth 2
```

**Mudar de pasta** — `Set-Location` (apelido `cd`):

```powershell
Set-Location Documentos
Set-Location ..
Get-Location
```

**Ler um arquivo** — `Get-Content` (apelido `cat`):

```powershell
Get-Content notas.txt
Get-Content log.txt -Tail 20
Get-Content log.txt -Wait
```

`-Tail 20` mostra as últimas 20 linhas. `-Wait` fica acompanhando o arquivo conforme ele cresce, parecido com o `tail -f` do Linux.

**Copiar, mover e apagar** — `Copy-Item`, `Move-Item` e `Remove-Item` (apelidos `cp`, `mv` e `rm`):

```powershell
Copy-Item relatorio.txt -Destination .\backup\ -Force
Move-Item relatorio.txt -Destination .\final.docx -Force
Remove-Item temp.txt -Force
```

`-Force` sobrescreve o destino. `-Recurse` trabalha com pastas inteiras. **Apagar no PowerShell não vai para a Lixeira**: o arquivo some de vez.

**Buscar um texto** — `Select-String` (apelido `sls`):

```powershell
Select-String -Path *.txt -Pattern "erro"
Select-String -Path .\logs\ -Pattern "timeout" -Recurse
```

## Pipeline: encadear comandos

O pipe `|` liga a saída de um comando na entrada do seguinte. Como cada etapa recebe e devolve objetos, dá para filtrar, ordenar e somar em uma linha só:

```powershell
Get-ChildItem *.txt | Select-String -Pattern "erro"
Get-ChildItem | Where-Object { $_.Length -gt 1MB } | Sort-Object Length
Get-ChildItem | Measure-Object -Property Length -Sum
```

Na segunda linha, o primeiro comando entrega os arquivos, o `Where-Object` filtra os que têm mais de 1 MB e o `Sort-Object` ordena pelo tamanho. Na terceira, o `Measure-Object` soma as propriedades Length.

## Variáveis: guardar e reaproveitar valores

Variáveis começam com `$` e valem até o fim da sessão:

```powershell
$pasta = "C:\Users\Ana\Documentos"
$arquivo = Join-Path $pasta "notas.txt"
Get-Content $arquivo
```

O `Join-Path` monta caminhos sem depender de barra invertida digitada à mão. Valores do ambiente do Windows usam o prefixo `$env:`, como `$env:USERNAME` e `$env:USERPROFILE`.

## Ajuda: onde procurar quando não souber

**`Get-Help`** abre a documentação de um comando:

```powershell
Get-Help Get-ChildItem
Get-Help Get-ChildItem -Examples
Get-Help Get-ChildItem -Full
Get-Help Copy-Item -Parameter Destination
```

Por padrão, `Get-Help` mostra só um resumo. `-Examples` traz exemplos prontos, `-Full` mostra descrição, parâmetros e exemplos, e `-Parameter` explica um parâmetro específico. `Get-Help about_Execution_Policies` abre os textos conceituais do próprio PowerShell.

**`Get-Command -Syntax`** mostra a sintaxe de um comando quando a ajuda não está instalada.

**`Update-Help`** baixa a ajuda dos módulos do Windows — normalmente é preciso rodar como administrador. Depois disso, a ajuda sai completa em vez do resumo.

## Executar scripts e a ExecutionPolicy

Script é um arquivo de texto com extensão `.ps1` guardando uma sequência de comandos. Salve como `backup.ps1` e execute com o caminho relativo:

```powershell
.\backup.ps1
```

O `.\` não é exagero: sem ele, o PowerShell procura o arquivo apenas nas pastas do sistema e não acha o que está do seu lado. Quando dá erro aqui, quase sempre é bloqueio de política, não erro no script.

A **ExecutionPolicy** define quais scripts podem rodar. Ela **não é uma barreira de segurança** — a Microsoft é explícita sobre isso — e sim uma trava para evitar que você execute algo por engano. As principais:

- **Restricted**: permite comandos, mas bloqueia scripts. É a padrão em muitos PCs.
- **RemoteSigned**: scripts criados no próprio computador rodam; scripts baixados da internet precisam de assinatura digital.
- **AllSigned**: tudo precisa de assinatura de editor confiável.
- **Bypass**: não bloqueia nada e não avisa. Serve para sessões específicas.

Veja o que vale no seu PC:

```powershell
Get-ExecutionPolicy -List
Get-ExecutionPolicy
```

Para liberar scripts locais ou assinados apenas para o seu usuário:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

O escopo `CurrentUser` afeta só você; `LocalMachine` afeta todos os usuários do PC. Para uma execução isolada, sem gravar configuração, prefira passar o parâmetro na chamada:

```powershell
powershell.exe -ExecutionPolicy Bypass -File .\backup.ps1
```

**Desligar a política globalmente não é o caminho.** Se um script não roda, leia a mensagem de erro antes de afrouxar a trava.

## Segurança: prudência com scripts e exclusões

- **Não rode script que você não leu.** Comando copiado de fórum, vídeo ou mensagem é a origem mais comum de problema.
- **Confira a assinatura** de scripts prontos: `Get-AuthenticodeSignature .\instalador.ps1`.
- **Arquivo baixado da internet** pode vir marcado como bloqueado. `Unblock-File -Path .\instalador.ps1` remove a marca — depois de conferir o conteúdo.
- **`Remove-Item` não tem lixeira.** Confira antes com `Get-ChildItem` ou `Test-Path` e, na dúvida, prefira `Move-Item` para uma pasta temporária.
- **Nunca grave senha, token ou chave em script que vá para o Git.** O histórico do repositório guarda.

## Automação simples: do script manual à tarefa agendada

Automatizar começa com um passo repetido transformado em arquivo `.ps1`. Por exemplo, um script que copia os documentos do dia para uma pasta de backup.

Depois que o script funciona rodado na mão, agende a execução:

- **Agendador de Tarefas do Windows**: criar tarefa básica, gatilho por horário, ação "Iniciar um programa" apontando para `powershell.exe` e o caminho do script em `-Argument`.
- **PowerShell 5.1** traz `Register-ScheduledTask`, `New-ScheduledTaskAction` e `New-ScheduledTaskTrigger` para fazer o mesmo por linha de comando.

Rode o script na mão, com os dados de verdade, antes de deixar o sistema executar sozinho. Automação sem teste é só erro repetido em horário marcado.

## Checklist final

- [ ] Entendi a diferença entre objeto, texto e formatação
- [ ] Sei abrir o PowerShell e conferir a versão com `$PSVersionTable`
- [ ] Listo, entro e leio arquivos com `Get-ChildItem`, `Set-Location` e `Get-Content`
- [ ] Copio, movo e apago com `Copy-Item`, `Move-Item` e `Remove-Item`
- [ ] Encontro textos com `Select-String`
- [ ] Uso o pipe para filtrar, ordenar e somar
- [ ] Guardo valores em variáveis e leio o ambiente com `$env:`
- [ ] Consulto `Get-Help`, `Get-Command -Syntax` e `Update-Help`
- [ ] Entendo o que é ExecutionPolicy e consulto com `Get-ExecutionPolicy -List`
- [ ] Executo scripts com `.\` e sei ler a mensagem de bloqueio
- [ ] Prefiro o escopo `CurrentUser` a mexer na configuração do PC inteiro
- [ ] Verifico assinatura e conteúdo de scripts antes de executar

## Perguntas frequentes

### Preciso desinstalar o Prompt de Comando para usar o PowerShell?

Não. Os dois convivem no Windows. O PowerShell executa programas do Windows como o `cmd` executa, e ainda pode chamar o `cmd` de dentro dele quando algum script antigo depender de `cmd /c`.

### Posso usar o PowerShell no Mac e no Linux?

Sim, a partir da versão 7 (`pwsh`). Ele foi reescrito para ser multiplataforma, com os mesmos cmdlets. A versão 5.1 é exclusiva do Windows.

### Um script foi bloqueado. Posso desligar a ExecutionPolicy?

Leia a mensagem de erro antes. Quase sempre o bloqueio vem de `Restricted` ou `RemoteSigned` em script baixado da internet. A saída mais limpa é liberar só para o seu usuário com `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`, ou rodar uma vez com `-ExecutionPolicy Bypass` no comando. Desligar a política do PC inteiro resolve o sintoma e derruba a proteção para todo mundo.
