---
title: 'IA que lê exames: onde ela ajuda, onde erra e por que o radiologista continua ali'
description: 'São centenas de ferramentas de IA aprovadas para imagem médica, mas só uma minoria passou por teste prospectivo. Entenda triagem, falso positivo, limite de evidência e o que perguntar quando o laudo cita IA.'
pillar: ciencia
lang: pt
updated: 2026-12-13
published: 2026-12-13
sources:
  - name: 'JAMA Network Open — FDA approval of AI/ML devices in radiology: systematic review (2025)'
    url: 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2841066'
  - name: 'BJR Artificial Intelligence — Diagnostic accuracy of AI-assisted radiology in cancer (2025)'
    url: 'https://academic.oup.com/bjrai/article/2/1/ubaf016/8322749'
  - name: 'npj Digital Medicine — The clinician-AI interface in FDA-cleared devices (2024)'
    url: 'https://link.springer.com/article/10.1038/s41746-024-01080-1'
  - name: 'Radiology — Navigating the AI landscape in medical imaging (2025)'
    url: 'https://pubs.rsna.org/doi/10.1148/radiol.240982'
  - name: 'Radiology — Clinical validation of a generative AI model for chest radiograph reporting (2025)'
    url: 'https://pubs.rsna.org/doi/10.1148/radiol.250568'
---

"Uma IA leu meu exame" virou frase comum. O que isso significa muda muito de hospital para hospital: pode ser um software que só ordena a fila de tomografias, pode ser um que marca um nódulo suspeito, e pode ser um que escreve um rascunho de laudo.

Este guia explica o que existe de verdade, o que os estudos medem e por que a frase "a IA detecta câncer melhor que o médico" precisa de contexto. **Não é orientação médica.**

## O que já está aprovado

Até 2024, a FDA (agência reguladora dos EUA) tinha autorizado **950 dispositivos de IA/aprendizado de máquina** para uso médico. Desses, **723 eram de radiologia** — 76% do total. O crescimento é recente: 33 aprovações entre 1995 e 2015, contra 221 só em 2023.

Isso não quer dizer 723 produtos no mercado brasileiro nem 723 hospitais usando. Quer dizer que existe uma categoria regulatória grande, com finalidades bem diferentes.

## Os cinco tipos de ferramenta

A revisão da npj Digital Medicine classificou os produtos aprovados em cinco usos:

1. **Triagem (triage).** O software olha o exame e avisa "este caso parece urgente", para entrar na frente. É o tipo mais comum.
2. **Detecção.** Aponta uma lesão específica (nódulo, fratura, hemorragia).
3. **Diagnóstico assistido.** Dá uma probabilidade ou classificação.
4. **Quantificação.** Mede volume, espessura, fluxo.
5. **Melhoria de imagem.** Reduz ruído, acelera reconstrução.

**Triagem não é diagnóstico.** A própria FDA já emitiu comunicado lembrando que os dispositivos de triagem de oclusão de grande vaso não são diagnósticos e não descartam o problema. Ou seja: "a IA não marcou nada" não é resultado normal.

## O que os estudos mostram

Uma meta-análise de 2025 reuniu 34 estudos que compararam radiologistas com e sem apoio de IA em diagnóstico de câncer. Em 23 estudos com dados combináveis:

- **Sensibilidade:** 0,67 sem IA contra **0,79 com IA**.
- **Especificidade:** 0,82 sem IA contra **0,87 com IA**.

Sensibilidade é a capacidade de achar o que existe; especificidade, de não marcar o que não existe. O ganho é real e mensurável. Mas metade dos estudos tinha risco de viés relevante, e os autores pedem cautela na generalização.

Outro dado importante: **97% das aprovações passaram pelo caminho 510(k)**, que compara o novo produto a um já existente. Só 5% dos dispositivos de radiologia tinham teste prospectivo documentado, e 29% tinham algum teste clínico. Apenas seis reuniam os três tipos de evidência. Isso não significa que são ruins: significa que a evidência pública é limitada, e o hospital precisa avaliar o que compra.

## O caso do laudo gerado por IA

Um estudo de 2025 testou um modelo generativo para escrever laudos de raio-X de tórax. Comparado ao laudo de radiologista:

- **Sensibilidade maior:** 81,2% contra 59,4%.
- **Especificidade menor:** 81,0% contra 93,6%.

Traduzindo: a IA deixou passar menos alterações, mas marcou mais coisas que não eram alterações. Em um sistema de saúde, isso vira mais exames de repetição, mais ansiedade e mais custo. Em outro estudo, o uso do rascunho de IA reduziu o tempo de leitura de 34,2 para 19,8 segundos.

O padrão se repete: **IA ajuda a não perder, mas erra ao marcar demais.** Por isso a revisão humana continua obrigatória.

Vale notar que os dois erros têm consequências diferentes. Um falso negativo pode atrasar diagnóstico; um falso positivo gera exame extra, biópsia desnecessária e ansiedade. Nenhum sistema sério otimiza só um dos lados: a escolha do ponto de corte é uma decisão clínica, não só técnica.

## Por que o radiologista não saiu de cena

- **Nenhum dispositivo autorizado para radiologia interpreta imagem automaticamente sem revisão do médico.** Isso é o que a literatura regulatória registra até hoje.
- **O erro tem contexto.** Um nódulo pode ser cicatriz, artefato ou variação anatômica. A decisão usa histórico, sintoma e exame anterior.
- **Responsabilidade é humana.** Quem assina o laudo responde por ele.

## O que "acurácia de 95%" quer dizer (e não quer dizer)

Número de acurácia sozinho engana. Pergunte:

1. **Qual população foi testada?** Um estudo com exames de um hospital alemão pode não valer para a população do seu.
2. **Qual é a prevalência da doença?** Em exame de rotina, a maioria é normal; isso muda o valor preditivo.
3. **Comparado a quem?** A um radiologista experiente ou a um iniciante?
4. **Foi prospectivo?** Teste em dados antigos não é o mesmo que teste no fluxo real.
5. **Qual é o custo do falso positivo?** Em triagem de câncer, pode significar biópsia desnecessária.

## O que perguntar quando o laudo cita IA

- O software foi usado como apoio ou como triagem?
- O resultado foi revisado por um radiologista?
- O que significa "não detectado" nesse exame?
- Preciso repetir o exame? Em quanto tempo?
- Existe limitação técnica conhecida para o meu caso?

Perguntas simples, que qualquer serviço de imagem deveria responder.

## O que é boato

- **"IA substitui o radiologista."** Nenhum dispositivo aprovado faz interpretação automática sem revisão médica.
- **"IA detecta câncer com 99% de precisão."** Depende do câncer, do exame e da população. Número sem contexto não é informação.
- **"O laudo foi feito por IA, então é mais confiável."** Pode ser mais rápido; confiabilidade depende de validação e revisão.
- **"A IA nunca erra."** Todo modelo tem falso positivo e falso negativo.
- **"Se a IA não marcou, estou livre."** Triagem não descarta doença.

## Checklist para ler notícia sobre IA médica

- [ ] A ferramenta tem aprovação regulatória? Qual finalidade?
- [ ] É triagem, detecção ou diagnóstico?
- [ ] Houve teste prospectivo em pacientes reais?
- [ ] O estudo informa sensibilidade e especificidade?
- [ ] Os autores discutem falso positivo?
- [ ] O texto separa resultado de promessa?

## Perguntas frequentes

### A IA pode errar mais que o médico?

Pode errar diferente. Em geral, a literatura mostra ganho de sensibilidade com perda de especificidade quando a IA apoia o radiologista. O erro não desaparece; muda de lugar.

### Meu hospital usa IA e eu não fui avisado. É permitido?

Práticas de transparência variam. O correto é o serviço informar quando há apoio automatizado relevante. Você pode perguntar.

### IA lê ressonância e tomografia igual?

Cada modelo é treinado para uma modalidade e uma região do corpo. Um software de tórax não serve para cérebro.

### IA pode substituir a biópsia?

Não. Imagem sugere; biópsia confirma. Nenhuma ferramenta de imagem aprovada dispensa confirmação anatomopatológica quando ela é indicada.

### Isso vale para o Brasil?

Parte dessas ferramentas está disponível em serviços brasileiros, com aprovação da Anvisa. A disponibilidade e o uso variam por instituição.

O resumo: **IA em imagem já é útil como apoio, especialmente em triagem e detecção, mas erra, depende de validação e não assina laudo.** Desconfie de manchete que promete diagnóstico automático — a regulação ainda não chegou lá.
