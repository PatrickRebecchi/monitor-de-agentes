# Monitor de agentes

Painel local, **só de leitura**, das sessões do Claude Code e do Codex nesta máquina.
No **Escritório**, cada projeto é uma sala em pixel art e cada sessão um personagem; a **Lista** mostra só os cartões.

Quem está parado há mais de 5 minutos vai andando descansar na Copa e volta para a mesa quando trabalha
(correndo, se já estiver trabalhando). Com movimento reduzido no sistema, a troca é direta.

Quem está rodando testes ou auditoria vai para a **Sala de testes**: comando como `npm test`, `npm audit`,
`vitest`, `pytest` ou `mvnw test` (fica ao menos 1 minuto), skill de auditoria (até o fim do turno) ou
subagente de teste enquanto trabalha. Vale só para o Claude Code.

No Escritório: arraste para mover, use a roda ou os botões para o zoom e ⛶ para enquadrar tudo. Clicar num
personagem (ou na lista lateral) abre os detalhes; `/` busca e `Esc` fecha.

```
npm start      # abre em http://localhost:4780 (mostra o título das sessões)
npm test
```

Requer Node 22.13+. Sem dependências: não há `npm install`.

## Configuração (variáveis de ambiente, opcionais)

| Variável | Padrão |
|---|---|
| `MONITOR_PORT` | `4780` |
| `CLAUDE_CONFIG_DIR` | `~/.claude` |
| `CODEX_HOME` | `~/.codex` |

## Início automático (Windows)

`npm run inicio:instalar` faz o monitor iniciar sem janela no login do usuário atual (valor
`MonitorDeAgentes` em `HKCU\...\Run`, sem administrador). `npm run inicio:remover` desfaz. Para encerrar o
que está rodando, no PowerShell:

```
Stop-Process -Id (Get-NetTCPConnection -LocalPort 4780 -State Listen).OwningProcess
```

Se mover a pasta do monitor, instale de novo.

## Título das sessões

Com `--titulos` (já no `npm start` e no início automático), cada agente do Claude Code mostra o título da
sessão: um resumo curto da conversa, ou o nome que você deu. Para esconder, use `node server.mjs`.

## O que a sessão está pedindo

Também com `--titulos`, uma sessão esperando você mostra um resumo do pedido: a descrição curta do comando,
o nome do arquivo ou o texto da pergunta. Nunca o comando em si. A descrição é escrita pelo Claude e pode não
contar tudo o que o comando faz: confira e responda no próprio Claude Code.

## Meu uso

O botão **Meu uso** (tecla `U`) soma os tokens das transcrições do Claude Code: últimas 5 horas, hoje, 7 dias,
por dia, modelo e projeto (a pasta em que a sessão começou). Não é o percentual do limite do plano e não inclui uso fora desta máquina. Codex
não entra.

### Percentual do plano no topo

`npm run plano:instalar` acrescenta uma *statusline* ao `settings.json` do Claude Code (faz cópia de
segurança e não sobrescreve uma que já exista). Ela guarda só os percentuais de 5 horas e semana, com os
horários de reinício, em `~/.claude-monitor/limites.json`. Os números chegam depois de uma resposta em sessão
aberta no terminal, e dependem de o plano informá-los. Para desfazer: `npm run plano:remover`.

## Arte de terceiros

Os personagens, móveis, pisos e paredes são do [Habblaud](https://github.com/marmottajr/habblaud),
de Márcio Junior, sob licença MIT (`vendor/habblaud/LICENSE`). `public/vendor/arte.js` foi gerado uma vez
com esbuild 0.28.2 a partir de `vendor/habblaud/entrada.ts`; a única alteração nos fontes é
`shared/i18n.ts`, trocado por uma versão sem dicionários. Para gerar de novo, dentro de `vendor/habblaud/`:

```
npx esbuild@0.28.2 entrada.ts --bundle --format=esm --target=es2022 --charset=utf8 --outfile=../../public/vendor/arte.js
```

(depois, recolocar o comentário de licença no topo do arquivo).

## Segurança

- Escuta apenas em `127.0.0.1`.
- Recusa `Host` que não seja local e qualquer método além de GET e HEAD.
- O monitor não grava arquivos nem faz conexões externas e não usa plugins ou hooks. A exceção, opcional, é a
  statusline do percentual do plano.
- Vai à tela só: nome da pasta do projeto, nome da sessão, estado, nomes e horários das últimas ferramentas,
  modelo, duração do último turno, tempos e totais de tokens. Nunca o texto das conversas, comandos ou argumentos; com
  `--titulos`, o resumo curto de cada sessão também aparece.
- Sem login: outros processos e usuários desta máquina conseguem ler essa mesma lista.

## Limitações

- Lê formatos internos das ferramentas; uma atualização delas pode quebrar a leitura.
- Codex: não há como saber se a sessão está aberta nem se espera aprovação. Aparecem as sessões com
  atividade nas últimas 12 h; turno sem novidade por 5 min vira "Sem atividade recente".
- Subagentes não aparecem separados.
- Os nomes dos personagens são fictícios, derivados do identificador da sessão.
- Ferramentas recentes vêm só do trecho final (256 KB) da transcrição.
