---
title: 'Docker: primeiros passos para quem nunca containerizou nada'
description: 'O que é container, a diferença entre imagem e container, como instalar o Docker no Windows, Linux e macOS, os comandos essenciais, um Dockerfile simples, Docker Compose, volumes e as cuidados básicos de segurança.'
pillar: linux
lang: pt
updated: 2026-12-03
published: 2026-12-03
sources:
  - name: 'Docker — Instalar o Docker Engine'
    url: 'https://docs.docker.com/engine/install/'
  - name: 'Docker — Instalar o Docker Desktop no Windows'
    url: 'https://docs.docker.com/desktop/setup/install/windows-install/'
  - name: 'Docker — Referência da linha de comando: docker run'
    url: 'https://docs.docker.com/engine/reference/commandline/run/'
  - name: 'Docker — Segurança do Docker Engine'
    url: 'https://docs.docker.com/engine/security/'
---

Um container é um processo rodando isolado do resto da máquina, com sua própria cópia do sistema de arquivos e sua própria rede. Em vez de instalar um programa no seu computador, você empacota o programa junto com o que ele precisa para funcionar — bibliotecas, configuração, dependências — e roda isso isolado.

Isso resolve três problemas do dia a dia. **"Funciona na minha máquina"**: o ambiente é o mesmo para todo mundo, porque é a mesma imagem. **Conflito de versão**: dois projetos podem usar versões diferentes do mesmo banco ou biblioteca sem atrapalhar um ao outro. **Limpeza**: quando o container sai, tudo que ele criou some junto, sem resíduo no sistema.

O Docker é a ferramenta que cria e administra esses containers. Ele existe no Linux desde 2013 e virou o padrão de fato da área.

## Imagem x container: a diferença que importa

**Imagem** é o pacote, pronto e guardado no seu computador. **Container** é a instância rodando desse pacote.

Uma imagem nunca muda: é um conjunto de camadas somente leitura. Quando você roda `docker run`, o Docker cria um container a partir da imagem — uma cópia de trabalho descartável por cima dela.

Na prática: você pode ter uma imagem do PostgreSQL e subir cinco containers dela, cada um com seus próprios dados. Apagar os containers não apaga a imagem. É essa separação que torna o fluxo previsível.

## Docker Desktop x Docker Engine

São duas coisas que aparecem no mesmo lugar e confundem muita gente.

**Docker Engine** é o motor: o daemon que cria containers, imagens e redes. É um serviço de Linux e roda nativo em servidores Linux.

**Docker Desktop** é o aplicativo de desktop que empacota o Engine mais uma interface gráfica, ferramentas extras e o que falta para rodar Linux em Windows e macOS.

Resumo prático: **no Linux você instala o Engine; no Windows e no macOS, quase sempre o Docker Desktop**, porque o Engine precisa de um kernel Linux e o Desktop cuida da máquina virtual leve que dá esse kernel. Em servidor Linux, o Engine sozinho é mais leve e mais comum.

## Instalando sem prometer facilidade

O caminho muda bastante por sistema e vale conferir os requisitos antes de começar.

**Windows.** O Docker Desktop usa WSL 2 por padrão. Os requisitos oficiais pedem Windows 10 22H2 (build 19045) ou Windows 11 23H2 (build 22631) ou mais recente, **8 GB de RAM** e virtualização habilitada na BIOS/UEFI. Habilitar o recurso WSL 2 exige administrador uma vez. A instalação por usuário não pede conta de administrador. Atenção: o Docker Desktop não é suportado no Windows Server, e as edições Home e Education rodam apenas containers Linux.

**Linux.** Instale o Docker Engine pelo pacote da sua distribuição — Ubuntu, Debian, Fedora, RHEL e AlmaLinux têm instruções próprias na documentação oficial. O script de instalação automática (`get.docker.sh`) é rápido, mas a própria documentação avisa que ele não é recomendado para produção. Derivados de Ubuntu e Debian podem funcionar, mas a Docker não os testa.

**macOS.** Baixe o `.dmg` e arraste o Docker para a pasta Aplicações. Requisitos: uma versão de macOS suportada (a atual e as duas anteriores) e **pelo menos 4 GB de RAM**. Intel e Apple silicon têm instaladores separados.

Depois de instalar, confirme com `docker version` e `docker run hello-world`.

## Os comandos essenciais

Rodar um container:

```
docker run --name meu-app -d -p 8080:80 imagem
```

`-d` deixa em segundo plano, `--name` dá um nome para você não precisar guardar o ID, `-p 8080:80` publica a porta 8080 do computador na porta 80 do container.

O resto do dia a dia:

- `docker ps` lista containers rodando; `docker ps -a` inclui os parados.
- `docker images` lista as imagens locais.
- `docker pull imagem` baixa a imagem sem rodar nada.
- `docker stop nome` e `docker start nome` param e sobem um container.
- `docker rm nome` apaga o container; com `-f` apaga mesmo em execução.
- `docker rmi imagem` apaga a imagem.
- `docker logs nome` mostra a saída; com `-f` acompanha em tempo real, com `-t` mostra horário, com `--tail 100` mostra só as últimas 100 linhas.
- `docker exec -it nome sh` abre um shell dentro do container em execução.
- `docker build -t minha-imagem .` constrói uma imagem a partir do Dockerfile da pasta atual.
- `docker stats` mostra uso de CPU e memória em tempo real.

**Nomeie sempre seus containers.** Sem nome, o Docker inventa um (tipo `vibrant_cannon`) e você perde a referência.

## Um Dockerfile simples

O Dockerfile é a receita da imagem. Cada linha é uma instrução:

```dockerfile
FROM python:3.12-alpine
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["python", "app.py"]
```

`FROM` escolhe a imagem base, `WORKDIR` define a pasta de trabalho, `COPY` leva arquivos, `RUN` executa um comando durante a construção, `EXPOSE` documenta a porta e `CMD` é o que roda quando o container sobe. O arquivo se chama `Dockerfile`, sem extensão — muitos editores acrescentam `.txt` e a construção falha.

Depois: `docker build -t minha-app .` e `docker run --rm -p 8000:8000 minha-app`.

## Docker Compose: a introduction

Compose descreve vários containers em um arquivo YAML e sobe tudo junto.

```yaml
services:
  web:
    build: .
    ports:
      - "8000:8000"
  redis:
    image: redis:alpine
```

Os comandos mais úteis: `docker compose up -d` sobe tudo em segundo plano, `docker compose logs -f` acompanha os logs de todos os serviços, `docker compose exec web env` roda um comando dentro de um serviço, `docker compose down` derruba a stack, `docker compose down -v` derruba **e apaga os volumes** — cuidado com esse último.

Vale um arquivo `.dockerignore` no projeto. Sem ele, o Docker envia a pasta inteira para a construção, incluindo seu `.env` com possíveis segredos.

## Volumes e portas

**Portas.** O formato é `porta_do_computador:porta_do_container`. Com `-p 8080:80`, quem acessa `localhost:8080` chega à porta 80 do container. Se você escrever só `-p 80`, a porta vai para todas as interfaces, ou seja, **alcança a rede toda** — e o Docker escreve as próprias regras de firewall, então uma regra de bloqueio do sistema pode não valer.

**Volumes.** Servem para o dado sobreviver ao container. Bind mount (`-v ./dados:/app/dados`) aponta para uma pasta do computador — bom para código em desenvolvimento. Volume nomeado (`docker volume create meus_dados` e `-v meus_dados:/app/dados`) é gerenciado pelo Docker e sobrevive a `docker compose down`. A documentação oficial recomenda `--mount` no lugar de `-v` por ser menos ambíguo.

## Segurança básica

- **Não rode como root sem necessidade.** Coloque `USER nobody` no Dockerfile ou use `--user` na hora de rodar. Dentro do container o root tem menos poder do que o root da máquina, mas ainda dá trabalho.
- **Só quem é confiável controla o daemon.** Por padrão o Docker roda como root no host. Quem fala com o daemon tem, na prática, controle sobre a máquina. No Windows, entrar no grupo `docker-users` equivale a dar acesso administrativo ao host.
- **Não publique porta sem firewall.** Como o Docker gerencia as próprias regras, fechar a porta no firewall do sistema pode não ter efeito. Vincule ao localhost (`-p 127.0.0.1:8080:80`) quando ela só precisa ser acessível na sua máquina.
- **Cuidado com imagens de terceiros.** Prefira imagens oficiais, fixe a tag ou o digest e confira a assinatura — o Docker Content Trust permite configurar o daemon para só aceitar imagens assinadas.
- **Nunca monte o socket do Docker dentro de um container.** `-v /var/run/docker.sock:/var/run/docker.sock` dá ao container controle total sobre o host.
- **`--privileged` é exceção.** Essa flag desliga o perfil seccomp, o AppArmor e o SELinux e dá acesso aos dispositivos do host. Com ela, o container pode abrir um shell root na máquina.

## Quando não usar Docker

- **Para scripts de cinco linhas.** O esforço de empacotar supera o ganho.
- **Quando o app precisa do hardware.** GPU dedicada, USB específico, sensores: a camada de isolamento atrapalha.
- **Para o seu dia a dia no computador.** Docker Desktop é ferramenta de desenvolvimento, não a forma de rodar seus aplicativos de sempre.
- **Em desempenho sensível.** Em Windows e macOS os containers rodam dentro de uma máquina virtual, com custo de disco e rede.
- **Quando você não precisa de reprodutibilidade.** Se todo mundo do time usa o mesmo setup e ninguém vai para o servidor, a complexidade extra não se paga.

## Checklist final

- [ ] Docker instalado (Engine no Linux, Desktop no Windows e macOS)
- [ ] `docker version` e `docker run hello-world` respondendo
- [ ] Containers sempre com `--name`
- [ ] Portas publicadas só quando necessárias, `127.0.0.1` quando for local
- [ ] Dockerfile sem `.txt`, com `.dockerignore` no projeto
- [ ] Nenhum container rodando como root sem motivo
- [ ] `.env` e arquivos de segredo fora da imagem e fora do versionamento
- [ ] Imagens de terceiros fixadas por tag ou digest
- [ ] Volume nomeado para todo dado que precisa persistir
- [ ] `docker system df` olhado antes de rodar `docker container prune`

## Perguntas frequentes

### Docker Desktop ou Docker Engine: qual eu uso?

No Linux, instale o Engine, que é mais leve e é o padrão em servidores. No Windows e no macOS, use o Docker Desktop, porque ele já traz o Engine e resolve a máquina virtual necessária. Os dois têm os mesmos comandos; muda quem cuida da interface e das atualizações.

### Como sei o que está rodando e o que ocupa espaço?

`docker ps` mostra os containers ativos; `docker ps -a` mostra todos; `docker stats` mostra CPU e memória em tempo real. Para disco, `docker system df` resume o uso. Cuidado com `docker container prune` e `docker image prune`: eles apagam de vez, sem confirmação.

### Um container é tão isolado quanto uma máquina virtual?

Não. O container compartilha o kernel com o sistema, o que o torna bem mais leve e rápido de subir. A contrapartida é que o isolamento é menor. Por isso a documentação recomenda rodar sem privilégios e nunca com `--privileged`.
