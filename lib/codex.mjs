import { statSync } from 'node:fs';
import { join } from 'node:path';
import { MAX_ACOES, curto, eventosDoFim, instante, lerTrecho, listar, nomeDoProjeto, numero } from './arquivos.mjs';

// Formato interno do Codex (conferido em rollouts da CLI): <home>/sessions/AAAA/MM/DD/rollout-*.jsonl.
// Não há PID nem registro de sessão aberta: vale a atividade recente do arquivo.
// Arquivos compactados (.zst) são sessões antigas e ficam de fora.
export const JANELA_MS = 12 * 60 * 60 * 1000;
export const SILENCIO_MS = 5 * 60 * 1000;

function* rollouts(dir) {
  for (const item of listar(dir)) {
    if (item.pasta) yield* rollouts(item.caminho);
    else if (item.nome.startsWith('rollout-') && item.nome.endsWith('.jsonl')) yield item;
  }
}

/** A primeira linha (session_meta) pode ser enorme; o cwd vem antes das instruções, então basta procurar. */
function cwdDaSessao(arquivo) {
  const achado = /"cwd":("(?:[^"\\]|\\.)*")/.exec(lerTrecho(arquivo));
  return achado ? JSON.parse(achado[1]) : undefined;
}

function analisar(arquivo) {
  let estado;
  let turnoMs;
  const acoes = [];
  for (const { type, payload, timestamp } of eventosDoFim(arquivo)) {
    if (type === 'event_msg') {
      if (payload?.type === 'task_started') estado ??= 'trabalhando';
      if (payload?.type === 'task_complete') turnoMs ??= numero(payload.duration_ms);
      if (payload?.type === 'task_complete' || payload?.type === 'turn_aborted') estado ??= 'parado';
    }
    if (type === 'response_item' && /^(function|custom_tool)_call$/.test(payload?.type) && acoes.length < MAX_ACOES) {
      const nome = curto(payload.name);
      if (nome) acoes.push({ nome, quando: instante(timestamp) });
    }
    if (estado && acoes.length >= MAX_ACOES) break;
  }
  return { estado, turnoMs, acoes };
}

export function lerSessoesCodex(home, { agora = Date.now() } = {}) {
  const sessoes = [];
  for (const item of rollouts(join(home, 'sessions'))) {
    try {
      const { mtimeMs } = statSync(item.caminho);
      const parado = agora - mtimeMs;
      if (parado > JANELA_MS) continue;
      let { estado, turnoMs, acoes } = analisar(item.caminho);
      // Sem marcador no trecho final, a atividade recente indica um turno longo em andamento.
      estado ??= parado < SILENCIO_MS ? 'trabalhando' : 'desconhecido';
      // Turno aberto e arquivo mudo: pode ser aprovação pendente, comando demorado ou sessão fechada.
      if (estado === 'trabalhando' && parado >= SILENCIO_MS) estado = 'desconhecido';
      sessoes.push({
        id: item.nome,
        agente: 'codex',
        projeto: nomeDoProjeto(cwdDaSessao(item.caminho)),
        estado,
        acao: acoes[0]?.nome,
        acoes,
        turnoMs,
        desde: mtimeMs,
      });
    } catch {
      // arquivo sendo gravado ou removido: aparece na próxima leitura
    }
  }
  return sessoes;
}
