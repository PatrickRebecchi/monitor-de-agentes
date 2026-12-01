# Monitor de agentes

Painel local, **só de leitura**, que mostra as sessões do Claude Code e do Codex como um escritório em pixel art.

Roda só na sua máquina e não faz conexões externas. Nunca mostra o texto das conversas, os comandos nem os
argumentos (detalhes em [Segurança e privacidade](#segurança-e-privacidade)).

![Escritório com salas de projeto, sala de testes e copa](docs/escritorio.png)

| Detalhes do agente | Meu uso |
|---|---|
| ![Sala de um projeto com o painel de detalhes aberto](docs/detalhes.png) | ![Janela Meu uso, com tokens por dia, modelo e projeto](docs/meu-uso.png) |

**Visão em lista**

![Cartões das sessões na visão em lista](docs/lista.png)

<sub>Capturas feitas com dados fictícios.</sub>

## Como usar

Requisitos:

- [Node.js](https://nodejs.org) 22.13 ou mais novo;
- Claude Code ou Codex usados nesta máquina;
- Windows. Não foi testado no Linux nem no macOS, e o início automático é exclusivo do Windows.

```
git clone https://github.com/PatrickRebecchi/monitor-de-agentes.git
cd monitor-de-agentes
npm start
```

Abra <http://localhost:4780>. Não há dependências, então não precisa de `npm install`. Para encerrar, `Ctrl+C`.

## O que ele mostra

- **Escritório:** cada projeto é uma sala e cada sessão, um personagem. A visão **Lista** mostra só os cartões.
- **Copa:** quem está parado há mais de 5 minutos vai andando descansar e volta para a mesa quando trabalha
  (correndo, se já estiver trabalhando). Com movimento reduzido no sistema, a troca é direta.
- **Sala de testes:** vai para lá quem roda um comando como `npm test`, `npm audit`, `vitest`, `pytest` ou
  `mvnw test` (fica ao menos 1 minuto), uma skill de auditoria (até o fim do turno) ou um subagente de teste
  (enquanto trabalha). Só Claude Code.
- **Título da sessão:** um resumo curto da conversa, ou o nome que você deu.
- **Pedido pendente:** quando uma sessão espera você, aparece a descrição curta do comando, o nome do arquivo ou o
  texto da pergunta. A descrição é escrita pelo Claude e pode não contar tudo o que o comando faz: confira e
  responda no próprio Claude Code.
- **Meu uso:** tokens do Claude Code (veja [abaixo](#meu-uso)).

Título e pedido pendente dependem da opção `--titulos`, já ligada no `npm start` e no início automático. Para
escondê-los, use `node server.mjs`.

### Controles

Arraste para mover, use a roda ou os botões para o zoom e ⛶ para enquadrar tudo. Clique em um personagem (ou na
lista lateral) para abrir os detalhes. `/` busca, `U` abre o Meu uso e `Esc` fecha.

## Opcionais

### Iniciar com o Windows

```
npm run inicio:instalar
npm run inicio:remover
```

O monitor passa a iniciar sem janela no login do usuário atual (valor `MonitorDeAgentes` em `HKCU\...\Run`, sem
administrador). Se mover a pasta, instale de novo. Para encerrar o que está rodando, no PowerShell:

```
Stop-Process -Id (Get-NetTCPConnection -LocalPort 4780 -State Listen).OwningProcess
```

### Percentual do plano no topo

```
npm run plano:instalar
npm run plano:remover
```

Acrescenta uma *statusline* ao `settings.json` do Claude Code (faz cópia de segurança e não sobrescreve uma que já
exista). Ela guarda só os percentuais de 5 horas e semana, com os horários de reinício, em
`~/.claude-monitor/limites.json`. Os números chegam depois de uma resposta em sessão aberta no terminal, e dependem
de o plano informá-los. Para mover a pasta, rode `plano:remover` antes e `plano:instalar` depois, já no lugar novo.

### Configuração por variáveis de ambiente

| Variável | Padrão |
|---|---|
| `MONITOR_PORT` | `4780` |
| `CLAUDE_CONFIG_DIR` | `~/.claude` |
| `CODEX_HOME` | `~/.codex` |

## Meu uso

O botão **Meu uso** soma os tokens das transcrições do Claude Code: últimas 5 horas, hoje, 7 dias, por dia, modelo
e projeto (a pasta em que a sessão começou). Não é o percentual do limite do plano, não inclui uso fora desta
máquina e não conta o Codex.

## Segurança e privacidade

- Escuta apenas em `127.0.0.1`.
- Recusa `Host` que não seja local e qualquer método além de GET e HEAD.
- O monitor não grava arquivos nem faz conexões externas e não usa plugins ou hooks. A exceção, opcional, é a
  statusline do percentual do plano.
- Vai à tela só: nome da pasta do projeto, nome da sessão, estado (inclusive se está testando), nomes e horários
  das últimas ferramentas, modelo, duração do último turno, tempos e totais de tokens. Com `--titulos`, também o
  título e o resumo do pedido pendente. Nunca o texto das conversas, comandos ou argumentos.
- Sem login: outros processos e usuários desta máquina conseguem ler essas mesmas informações.

## Limitações

- Lê formatos internos das ferramentas; uma atualização delas pode quebrar a leitura.
- Codex: não há como saber se a sessão está aberta nem se espera aprovação. Aparecem as sessões com atividade nas
  últimas 12 h; turno sem novidade por 5 min vira "Sem atividade recente".
- Subagentes não aparecem separados.
- Os nomes dos personagens são fictícios, derivados do identificador da sessão.
- Ferramentas recentes vêm só do trecho final (256 KB) da transcrição.

## Desenvolvimento

```
npm test
```

## Licença

[MIT](LICENSE). Componentes de terceiros mantêm as licenças que estão em `vendor/`.
