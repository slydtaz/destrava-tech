# ADR-002 — Separação de contas: produto vs. pessoal

Data: 2026-12-08
Status: aprovado - revisado pelo agente principal em 2026-12-08

## Decisão

Tudo que **consome limite, cota ou faturamento** fica na conta do produto
(`destravatech.suporte@gmail.com`). Tudo que é **identidade, credencial ou
infraestrutura sem consumo** fica centralizado na conta pessoal do responsável
(`macedoartur1250@gmail.com`).

## Mapa atual

| Serviço | Conta | Motivo |
|---|---|---|
| Make (cenários, webhooks, operações) | Produto | Plano Free tem limite de operações |
| Vercel do site (Hobby) | Produto (a confirmar no dashboard) | Limite de build/banda |
| AdSense | Produto / responsável adulto | Política e identidade do site |
| Gmail `destravatech.suporte` | Produto | Caixa que recebe as dicas |
| Google Cloud (projeto + OAuth client do MCP de Gmail) | **Pessoal** | Credencial/infra sem consumo; Gmail API é gratuita |
| MCP de Gmail (processo local) | Máquina do responsável | Sem cota de serviço |
| GitHub `slydtaz/destrava-tech` | Pessoal | Sem GitHub Actions no fluxo (build é na Vercel) |
| script-everything / automações locais | Máquina do responsável | Sem cota |

## Consequências

- O OAuth client do MCP de Gmail deve ser criado no projeto do Google Cloud da
  conta **pessoal**; as caixas autorizadas (produto e pessoais) entram como
  *test users*.
- Se um dia o repositório passar a usar GitHub Actions com minutos relevantes,
  mover para a conta do produto.
- Nunca colocar limite de produto em conta pessoal nem credencial pessoal em
  conta de produto sem necessidade.
