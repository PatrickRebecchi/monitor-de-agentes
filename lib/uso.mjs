// Uso de tokens do Claude Code, somado das transcrições. Só lê números, modelo, horário e pasta.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { join } from 'node:path';
import { curto, listar, nomeDoProjeto, numero } from './arquivos.mjs';

const HORA = 60 * 60 * 1000;
export const DIAS = 7;

function* transcricoes(dir) {
  for (const item of listar(dir)) {
    if (item.pasta) yield* transcricoes(item.caminho);
    else if (item.nome.endsWith('.jsonl')) yield item.caminho;
  }
}

function registro(linha) {
  // Filtro barato antes do JSON.parse: a maioria das linhas não tem consumo.
  if (!linha.includes('"usage"')) return undefined;
  let e;
  try {
    e = JSON.parse(linha);
  } catch {
    return undefined;
  }
  const uso = e?.type === 'assistant' ? e.message?.usage : undefined;
  const quando = Date.parse(e?.timestamp);
  if (!uso || !e.message.id || !Number.isFinite(quando)) return undefined;
  return {
    id: `${e.message.id}/${e.requestId ?? ''}`,
    quando,
    modelo: curto(e.message.model, 40) ?? 'desconhecido',
    projeto: nomeDoProjeto(e.cwd),
    entrada: numero(uso.input_tokens) ?? 0,
    saida: numero(uso.output_tokens) ?? 0,
    cacheGravado: numero(uso.cache_creation_input_tokens) ?? 0,
    cacheLido: numero(uso.cache_read_input_tokens) ?? 0,
  };
}

/** Lê só o que foi acrescentado desde a última vez; a linha ainda incompleta fica para depois. */
async function lerNovidades(arquivo, estado, tamanho) {
  let resto = Buffer.alloc(0);
  for await (const pedaco of createReadStream(arquivo, { start: estado.posicao, end: tamanho - 1 })) {
    const dados = resto.length ? Buffer.concat([resto, pedaco]) : pedaco;
    const fim = dados.lastIndexOf(10);
    if (fim < 0) {
      resto = dados;
      continue;
    }
    for (const linha of dados.toString('utf8', 0, fim).split('\n')) {
      const r = registro(linha);
      if (!r) continue;
      // A sessão conta no projeto onde começou: um "cd" para uma subpasta não cria outro projeto.
      estado.projeto ??= r.projeto;
      r.projeto = estado.projeto;
      estado.registros.set(r.id, r);
    }
    estado.posicao += fim + 1;
    resto = dados.subarray(fim + 1);
  }
}

const zero = () => ({ respostas: 0, entrada: 0, saida: 0, cacheGravado: 0, cacheLido: 0 });

function somar(total, r) {
  total.respostas += 1;
  for (const campo of ['entrada', 'saida', 'cacheGravado', 'cacheLido']) total[campo] += r[campo];
}

const inicioDoDia = (t) => new Date(t).setHours(0, 0, 0, 0);

function resumir(registros, agora) {
  // Os últimos 7 dias do calendário local, incluindo hoje.
  const dias = Array.from({ length: DIAS }, (_, i) => {
    const d = new Date(inicioDoDia(agora));
    d.setDate(d.getDate() - (DIAS - 1 - i));
    return { inicio: d.getTime(), ...zero() };
  });
  const periodos = { cincoHoras: zero(), hoje: zero(), semana: zero() };
  const modelos = new Map();
  const projetos = new Map();
  const grupo = (mapa, nome) => mapa.get(nome) ?? mapa.set(nome, { nome, ...zero() }).get(nome);

  for (const r of registros) {
    const dia = dias.findLast((d) => r.quando >= d.inicio);
    if (r.quando > agora - 5 * HORA) somar(periodos.cincoHoras, r);
    if (!dia) continue;
    somar(dia, r);
    somar(periodos.semana, r);
    if (r.quando >= dias.at(-1).inicio) somar(periodos.hoje, r);
    somar(grupo(modelos, r.modelo), r);
    somar(grupo(projetos, r.projeto), r);
  }
  const total = (x) => x.entrada + x.saida + x.cacheGravado;
  const ordenar = (mapa) => [...mapa.values()].filter((x) => total(x) > 0).sort((a, b) => total(b) - total(a));
  return { agora, periodos, dias, modelos: ordenar(modelos), projetos: ordenar(projetos) };
}

export function criarLeitorDeUso(config) {
  const arquivos = new Map();
  let emAndamento;

  async function varrer(agora) {
    const corte = agora - (DIAS + 1) * 24 * HORA;
    for (const arquivo of transcricoes(join(config, 'projects'))) {
      try {
        const { size, mtimeMs } = await stat(arquivo);
        if (mtimeMs < corte) continue;
        let estado = arquivos.get(arquivo);
        // Arquivo menor que o já lido foi regravado: recomeça.
        if (!estado || size < estado.posicao) arquivos.set(arquivo, estado = { posicao: 0, registros: new Map() });
        if (size > estado.posicao) await lerNovidades(arquivo, estado, size);
        for (const [id, r] of estado.registros) if (r.quando < corte) estado.registros.delete(id);
      } catch {
        // arquivo removido ou ilegível: entra na próxima leitura
      }
    }
    // Sessões retomadas copiam o histórico para outro arquivo: o id evita contar duas vezes.
    const unicos = new Map();
    for (const { registros } of arquivos.values()) for (const [id, r] of registros) unicos.set(id, r);
    return resumir(unicos.values(), agora);
  }

  // Pedidos simultâneos compartilham a mesma leitura.
  return (agora = Date.now()) => {
    emAndamento ??= varrer(agora).finally(() => { emAndamento = undefined; });
    return emAndamento;
  };
}
