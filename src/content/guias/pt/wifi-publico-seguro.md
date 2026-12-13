---
title: 'Wi-Fi público: como usar sem expor seus dados'
description: 'Os riscos das redes Wi-Fi públicas (hotspot falso, interceptação, portal cativo), o que o HTTPS resolve, quando a VPN ajuda, o que evitar e quais ajustes fazer no celular.'
pillar: seguranca
lang: pt
updated: 2026-12-03
published: 2026-12-03
canonical: '/guias/wifi-publico-como-proteger-seus-dados/'
sources:
  - name: 'CISA — Best Practices for Using Public Wi-Fi'
    url: 'https://www.cisa.gov/resources-tools/resources/best-practices-using-public-wi-fi-tip-card'
  - name: 'FTC — Are Public Wi-Fi Networks Safe? What You Need To Know'
    url: 'https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know'
  - name: 'CERT.br — Cartilha de Segurança para Internet (Fascículo Celulares e Tablets)'
    url: 'https://cartilha.cert.br/fasciculos/celulares-e-tablets/fasciculo-celulares-e-tablets.pdf'
  - name: 'Google — Conectar a redes Wi-Fi no Android (Ajuda do Android)'
    url: 'https://support.google.com/android/answer/9075847'
---

Wi-Fi de café, aeroporto ou hotel parece a forma mais fácil de continuar online. Mas rede aberta, ou com senha simples, não é rede "de confiança". A boa notícia: a maioria dos sites já usa criptografia, e alguns ajustes cortam boa parte do problema. Este guia separa a ameaça real do exagero.

## Os riscos reais das redes Wi-Fi públicas

**Hotspot falso.** Qualquer pessoa pode criar uma rede com o nome do estabelecimento — "Café_X_Gratis", "Hotel_WiFi" — e esperar que alguém conecte. O CERT.br recomenda confirmar o nome da rede com o balcão. Se aparecerem duas parecidas, pergunte qual é a oficial.

**Interceptação (man-in-the-middle).** Numa rede sem criptografia, quem está conectado pode observar o tráfego e se colocar no meio da comunicação. Você digita a senha no que parece ser o banco e entrega para outro.

**Portal cativo.** É a tela de login que aparece antes de navegar, comum em hotel e aeroporto. Também é um ponto de atenção: uma página falsa pode imitar o portal e pedir cartão, CPF ou senha de rede social.

**Compartilhamento de arquivos.** No Windows, o computador pode continuar visível e compartilhando pastas com a rede local. Em rede pública o perfil é marcado como "Pública" e o compartilhamento é desativado sozinho — nem sempre no hotel. Quem está na mesma rede pode tentar acessar arquivos e impressoras compartilhados.

## O que o HTTPS resolve — e o que não resolve

O cadeado e o "https" na barra de endereço significam que a comunicação entre o navegador e o site está criptografada: quem estiver na rede vê dados embaralhados, não o conteúdo.

A FTC resume o quadro atual: como a maioria dos sites usa criptografia, conectar-se a uma rede pública costuma ser seguro **quanto à leitura do tráfego**.

**O que resolve:** o conteúdo em trânsito — senha, cartão, o que você digita no formulário.

**O que não resolve:**

- **Site falso.** Se o endereço é o do golpe, o cadeado só confirma que você fala com o site falso em segurança aparente. A FTC avisa que os dados podem estar criptografados e ainda assim não seguros.
- **Aplicativos.** Nem todo app usa criptografia por padrão, e o navegador não avisa.
- **Identificação e hotspot falso.** O site continua vendo seu endereço IP, e o cadeado protege o caminho até o site, não o site em si.

## VPN: o que faz e o que não faz

Uma VPN (rede virtual privada) cria um túnel criptografado entre o aparelho e o servidor do provedor. O tráfego sai do servidor da VPN, quem está na rede vê apenas dados criptografados — inclusive o de apps que não cifrarem nada — e o seu endereço IP real fica escondido.

**O que ela não faz:**

- **Não deixa você anônimo.** A FTC avisa que a VPN transfere a confiança da rede para o provedor. Os sites continuam reconhecendo o que você entrega, como o e-mail em um formulário.
- **Não protege contra phishing, malware ou aplicativo falso.**
- **Não conserta rede falsa com nome certo.** Se você cair num hotspot falso, a senha vai para quem montou a rede.
- **Não substitui senha forte, verificação em duas etapas e sistema atualizado.**

**Como escolher, e por que desconfiar de VPN grátis desconhecida:**

- Prefira provedor com **empresa identificável**, política de privacidade publicada e auditoria independente. Aplicativo sem developer identificável é motivo para desistir.
- **Nunca instale VPN por anúncio, pop-up ou link que apareceu na rede.** Baixe da loja oficial ou do site do provedor.
- **Desconfie da gratuitidão.** Aplicativo grátis costuma ser sustentado por anúncios ou venda de dados — o oposto do que se espera de uma VPN. E desconfie de app que pede permissão demais (SMS, contatos, galeria): VPN não precisa disso.
- Instalar uma VPN é entregar a ela a leitura de todo o seu tráfego.

## O que evitar na rede pública (e o que usar no lugar)

O CISA é direto: não faça compras, operações bancárias ou tarefas sensíveis em rede sem fio pública. Use os dados do celular, em geral mais seguros.

**Evite na rede pública:** banco, Pix, cartão e qualquer login financeiro; compras e cadastro de cartão de crédito; documentos de trabalho, dados de clientes e sistemas da empresa; troca de senha ou criação de conta nova.

**Use no lugar:** **dados móveis** do chip; **hotspot do próprio celular**, que cria uma rede privada com senha; rede de alguém de confiança; ou esperar voltar para casa.

## Ajustes que reduzem o risco

Os nomes das opções mudam entre Android, iPhone, Windows e versões diferentes — o caminho pode variar.

1. **Desligue a conexão automática.** No Android, em Configurações → Rede e internet → Internet → Preferências de rede, desmarque "Ativar Wi-Fi automaticamente". No iPhone, em Ajustes → Wi-Fi, toque no (i) ao lado da rede e desmarque o acesso automático. O aparelho não entra sozinho em rede nova.
2. **Esqueça a rede depois de usar.** No Android, toque e segure o nome da rede e escolha "Esquecer"; no iPhone, toque no (i) e depois em "Esquecer esta rede". Sem a rede na lista, o aparelho não volta a se conectar.
3. **Desligue o compartilhamento de arquivos.** No Windows, marque o perfil de rede como "Pública" ao conectar. No celular, desative o AirDrop e o Bluetooth quando não estiver usando.
4. **Desligue o Wi-Fi quando terminar.** Principalmente no notebook: aparelho ligado o tempo todo vira alvo fácil.
5. **Mantenha o sistema, o navegador e os apps atualizados**, com verificação em duas etapas ativa.

## Portal cativo: o que observar

- Confirme o nome exato da rede antes de digitar qualquer coisa.
- **Digite o endereço você mesmo**, em vez de seguir link ou QR code do balcão — que pode apontar para um portal falso.
- **Não cadastre cartão, CPF ou senha de rede social para "liberar" a internet.** O portal legítimo pede aceite de termos e, às vezes, um e-mail. Dados bancários ali são sinal de golpe.
- Se aparecer aviso de certificado ou de site não seguro, saia e refaça a conexão.

## Viagem, hotel e aeroporto

- **Hotel:** trate a rede do quarto como rede pública e use os dados móveis no que é sensível.
- **Avião:** o Wi-Fi a bordo é mais restrito e monitorado que o de um café. Trate como inadequado para banco.
- **Notebook em viagem:** usar o celular como roteador costuma ser mais previsível que a rede do hotel.
- **Prefira rede com senha e criptografia** (WPA2 ou WPA3) a rede totalmente aberta, e **deixe o celular bloqueado**.
- **Baixe o essencial antes de sair:** app do banco, gerenciador de senhas, e-mail e backup. A queda de Wi-Fi no meio de um pagamento já é problema.

## Checklist final

- [ ] Confirmei o nome da rede com o pessoal do local
- [ ] Prefiro rede com senha (WPA2/WPA3) a rede totalmente aberta
- [ ] Conexão automática desligada e rede esquecida depois do uso
- [ ] Perfil "Pública" no Windows e compartilhamento de arquivos desativado
- [ ] AirDrop e Bluetooth desligados quando não estão em uso
- [ ] Só faço login em sites com cadeado e endereço conferido
- [ ] Banco, compras e Pix ficam para os dados móveis
- [ ] VPN ativa antes de abrir apps, se uso VPN
- [ ] Verificação em duas etapas ativa e sistema atualizado
- [ ] Hotspot do celular como plano B

## Perguntas frequentes

### O cadeado no navegador garante que estou seguro na rede pública?

Ele garante que a comunicação com aquele site está criptografada. Se o site em si for falso, a criptografia não ajuda: confira o endereço e desconfie de link recebido.

### A VPN deixa meu acesso anônimo?

Não. Ela criptografa o tráfego e muda o endereço IP aparente, mas quem opera o serviço passa a ver tudo. Os sites continuam reconhecendo o que você entrega a eles, e a VPN não bloqueia phishing.

### Dados móveis do celular são mais seguros que o Wi-Fi do hotel?

Em geral, sim — é a recomendação do CISA para tarefas sensíveis. Mas não é infalível: continue com senha forte, verificação em duas etapas e sistema atualizado.

Wi-Fi público não é proibido, é uma escolha que exige atenção. Confirme a rede e deixe o que é sensível para os dados do celular.
