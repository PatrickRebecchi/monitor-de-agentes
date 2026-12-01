import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MAX_ACOES, curto, eventosDoFim, instante, listar, nomeDoProjeto, numero } from './arquivos.mjs';
import { pedidoPendente } from './pedido.mjs';
import { emTeste } from './testes.mjs';

// Formato interno do Claude Code (conferido na 2.1.x): <config>/sessions/<pid>.json por sessão aberta e
// <config>/projects/<cwd com não alfanuméricos trocados por ->/<sessionId>.jsonl com a transcrição.
const ESTADOS = { busy: 'trabalhando', idle: 'parado', waiting: 'esperando', shell: 'shell' };

// ponytail: só confere se o PID existe. Um registro órfão cujo PID foi reusado apareceria como sessão
// aberta; para fechar isso seria preciso comparar `procStart` com o início real do processo.
export function processoVivo(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (erro) {
    return erro.code === 'EPERM';
  }
}

function acharTranscricao(config, cwd, sessionId) {
  // sessionId compõe um caminho: só o formato de id é aceito.
  if (!/^[\w-]+$/.test(sessionId)) return undefined;
  const projetos = join(config, 'projects');
  const nome = `${sessionId}.jsonl`;
  const direto = join(projetos, cwd.replace(/[^a-zA-Z0-9]/g, '-'), nome);
  if (existsSync(direto)) return direto;
  return listar(projetos).map((p) => join(p.caminho, nome)).find((a) => existsSync(a));
}

/**
 * Metadados do fim da transcrição: últimas ferramentas (nome e hora), modelo e duração do último turno.
 * Nunca devolve argumentos, textos ou resultados. A única exceção, quando pedida, é o título da sessão
 * (resumo curto gerado pelo Claude Code, ou o nome dado pelo usuário).
 */
function resumirTranscricao(arquivo, comTitulo) {
  const acoes = [];
  let modelo;
  let turnoMs;
  let tituloDado;
  let tituloGerado;
  for (const evento of eventosDoFim(arquivo)) {
    if (comTitulo && evento.type === 'custom-title') tituloDado ??= curto(evento.customTitle, 80);
    if (comTitulo && evento.type === 'ai-title') tituloGerado ??= curto(evento.aiTitle, 80);
    if (evento.type === 'system' && evento.subtype === 'turn_duration') turnoMs ??= numero(evento.durationMs);
    if (evento.type !== 'assistant' || !Array.isArray(evento.message?.content)) continue;
    modelo ??= curto(evento.message.model, 40);
    for (const c of evento.message.content.toReversed()) {
      const nome = c?.type === 'tool_use' ? curto(c.name) : undefined;
      if (nome && acoes.length < MAX_ACOES) acoes.push({ nome, quando: instante(evento.timestamp) });
    }
    if (acoes.length >= MAX_ACOES && turnoMs !== undefined && (!comTitulo || tituloDado || tituloGerado)) break;
  }
  return { acoes, acao: acoes[0]?.nome, modelo, turnoMs, titulo: tituloDado ?? tituloGerado };
}

export function lerSessoesClaude(config, { vivo = processoVivo, titulos = false } = {}) {
  const sessoes = [];
  for (const item of listar(join(config, 'sessions'))) {
    if (item.pasta || !item.nome.endsWith('.json')) continue;
    try {
      const r = JSON.parse(readFileSync(item.caminho, 'utf8'));
      if (!Number.isInteger(r.pid) || r.pid <= 0 || typeof r.sessionId !== 'string' || typeof r.cwd !== 'string') continue;
      if (!vivo(r.pid)) continue;
      const transcricao = acharTranscricao(config, r.cwd, r.sessionId);
      sessoes.push({
        id: r.sessionId,
        agente: 'claude',
        projeto: nomeDoProjeto(r.cwd),
        nome: curto(r.name),
        estado: ESTADOS[r.status] ?? 'desconhecido',
        esperando: r.status === 'waiting' ? curto(r.waitingFor) : undefined,
        ...(transcricao ? resumirTranscricao(transcricao, titulos) : { acoes: [] }),
        pedido: titulos && r.status === 'waiting' && transcricao ? pedidoPendente(transcricao) : undefined,
        testando: Boolean(transcricao) && (r.status === 'busy' || r.status === 'shell')
          && emTeste(transcricao, { segundoPlano: r.status === 'shell' }),
        iniciada: numero(r.startedAt),
        desde: r.statusUpdatedAt ?? r.updatedAt ?? r.startedAt,
      });
    } catch {
      // arquivo sendo gravado ou removido: aparece na próxima leitura
    }
  }
  return sessoes;
}
