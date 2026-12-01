// Painéis sobre a cena: indicadores, lista lateral, detalhes do agente e registro de atividade.
import { AGENTES, ESTADOS, ORDEM, avatar, descrever, elemento, personagem, situacao, tempo } from '/comum.js';

const MAX_ATIVIDADE = 30;
const porId = (id) => document.getElementById(id);
const sem = (texto) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** Um relógio é um texto que muda a cada leitura sem recriar o painel. */
function relogio(desde, prefixo = '') {
  const el = elemento('span', 'relogio');
  if (desde) {
    el.dataset.desde = desde;
    el.dataset.prefixo = prefixo;
  }
  return el;
}

const selo = (agente) => {
  const el = elemento('span', `selo ${agente}`, agente === 'codex' ? 'X' : 'C');
  el.title = AGENTES[agente];
  return el;
};

/** Só recria o conteúdo quando a assinatura muda, preservando foco e rolagem. */
function preencher(alvo, assinatura, montar) {
  if (alvo.dataset.assinatura === assinatura) return;
  alvo.dataset.assinatura = assinatura;
  const focado = alvo.contains(document.activeElement) ? document.activeElement.dataset.chave : undefined;
  alvo.replaceChildren(...montar());
  if (focado) alvo.querySelector(`[data-chave="${CSS.escape(focado)}"]`)?.focus({ preventScroll: true });
}

export function criarPaineis({ selecionar, centralizar }) {
  const busca = porId('busca');
  const detalhe = porId('detalhe');
  let dados = { agora: 0, sessoes: [] };
  let selecionada;

  function botao(classe, chave, aoClicar, ...filhos) {
    const el = elemento('button', classe, ...filhos);
    el.type = 'button';
    el.dataset.chave = chave;
    el.addEventListener('click', aoClicar);
    return el;
  }

  function linha(s) {
    const p = personagem(s.id);
    const agora = situacao(s);
    const el = botao(`linha ${s.estado}${s.id === selecionada ? ' selecionada' : ''}`, s.id, () => selecionar(s.id, true),
      avatar(p.seed),
      elemento('span', 'meio',
        elemento('span', 'cabecalho', elemento('strong', '', p.nome), selo(s.agente), relogio(s.desde)),
        elemento('span', 'sessao', s.titulo ?? s.nome ?? AGENTES[s.agente]),
        elemento('span', 'agora', `${agora.icone} ${agora.texto}`)),
      elemento('span', 'marca'));
    el.title = [s.titulo, ESTADOS[s.estado]].filter(Boolean).join(' · ');
    return el;
  }

  function lateral() {
    const termo = sem(busca.value.trim());
    const visiveis = dados.sessoes.filter((s) => !termo
      || sem(`${personagem(s.id).nome} ${s.projeto} ${s.nome ?? ''} ${s.titulo ?? ''} ${AGENTES[s.agente]}`).includes(termo));
    const grupos = new Map();
    const ordenadas = [...visiveis].sort((a, b) => ORDEM.indexOf(a.estado) - ORDEM.indexOf(b.estado) || a.id.localeCompare(b.id));
    for (const s of ordenadas) grupos.set(s.projeto, [...(grupos.get(s.projeto) ?? []), s]);

    const assinatura = JSON.stringify([termo, selecionada, visiveis.map((s) => [s.id, s.estado, s.testando, s.acao, s.pedido, s.nome, s.titulo, s.turnoMs, s.desde])]);
    preencher(porId('grupos'), assinatura, () => {
      if (!grupos.size) {
        return [elemento('p', 'vazio', termo ? 'Nada encontrado.' : 'Nenhuma sessão ativa. Abra o Claude Code ou o Codex em qualquer projeto.')];
      }
      return [...grupos].map(([projeto, lista]) => elemento('section', `grupo ${lista[0].estado}`,
        elemento('h3', '', elemento('span', 'projeto', projeto), elemento('span', 'contagem', String(lista.length))),
        ...lista.map(linha)));
    });
  }

  function detalhes() {
    const s = dados.sessoes.find((x) => x.id === selecionada);
    detalhe.hidden = !s;
    if (!s) return;
    const p = personagem(s.id);
    const agora = situacao(s);
    preencher(detalhe, JSON.stringify(s), () => {
      const fechar = botao('fechar', 'fechar', () => selecionar(undefined), '✕');
      fechar.setAttribute('aria-label', 'Fechar detalhes');
      const dado = (rotulo, valor) => valor && [elemento('dt', '', rotulo), elemento('dd', '', valor)];
      return [
        elemento('div', 'titulo', elemento('h2', '', 'Agente'), fechar),
        elemento('div', 'ficha', avatar(p.seed, 4), elemento('div', '',
          elemento('strong', 'nome-grande', p.nome),
          elemento('div', 'cabecalho', selo(s.agente), AGENTES[s.agente]),
          elemento('div', 'sala', `Sala ${s.projeto}`))),
        s.titulo && elemento('p', 'tarefa', s.titulo),
        elemento('div', `situacao ${s.estado}`, elemento('span', 'marca'), elemento('strong', '', ESTADOS[s.estado]),
          relogio(s.desde, 'há '), botao('acao', 'centralizar', () => centralizar(s.id), 'Centralizar')),
        elemento('h4', '', 'Agora'),
        elemento('div', 'destaque', elemento('span', 'icone', agora.icone), elemento('div', '',
          elemento('div', '', agora.texto),
          s.esperando && elemento('div', 'fraco', s.esperando),
          s.acao && elemento('div', 'fraco', `Última ferramenta: ${s.acao}`))),
        elemento('h4', '', 'Sessão'),
        elemento('dl', '', ...[
          dado('Nome', s.nome),
          dado('Modelo', s.modelo),
          dado('Aberta', s.iniciada && relogio(s.iniciada, 'há ')),
          dado('Último turno', s.turnoMs && tempo(s.turnoMs)),
        ].filter(Boolean).flat()),
        elemento('h4', '', 'Ferramentas recentes'),
        s.acoes?.length
          ? elemento('ol', 'historico', ...s.acoes.map((a) => {
            const d = descrever(a.nome);
            return elemento('li', '', elemento('span', 'icone', d.icone),
              elemento('span', 'meio', elemento('span', '', d.texto), d.texto !== a.nome && elemento('span', 'fraco', a.nome)),
              relogio(a.quando, 'há '));
          }))
          : elemento('p', 'fraco', 'Nenhuma no trecho recente.'),
      ];
    });
  }

  function atividade() {
    const eventos = dados.sessoes
      .flatMap((s) => (s.acoes ?? []).filter((a) => a.quando).map((a) => ({ ...a, s })))
      .sort((a, b) => b.quando - a.quando)
      .slice(0, MAX_ATIVIDADE);
    preencher(porId('eventos'), JSON.stringify(eventos.map((e) => [e.s.id, e.nome, e.quando])), () => {
      if (!eventos.length) return [elemento('li', 'vazio', 'Nenhuma ferramenta usada ainda.')];
      return eventos.map(({ s, nome, quando }) => {
        const p = personagem(s.id);
        const d = descrever(nome);
        return elemento('li', '', elemento('time', '', new Date(quando).toLocaleTimeString('pt-BR')),
          botao('quem', `${s.id}/${quando}/${nome}`, () => selecionar(s.id, true), avatar(p.seed, 1), p.nome),
          elemento('span', 'onde', s.projeto), elemento('span', 'oque', `${d.icone} ${d.texto}`));
      });
    });
  }

  function indicadores() {
    const conta = (estado) => dados.sessoes.filter((s) => s.estado === estado).length;
    const itens = [
      ['salas', new Set(dados.sessoes.map((s) => s.projeto)).size],
      ['agentes', dados.sessoes.length],
      ['trabalhando', conta('trabalhando'), 'trabalhando'],
      ['em comando', conta('shell'), 'shell'],
      ['esperam você', conta('esperando'), 'esperando'],
    ];
    preencher(porId('indicadores'), JSON.stringify(itens), () => itens.map(([rotulo, valor, estado]) => elemento('li',
      estado && valor ? `${estado} ativo` : '', elemento('strong', '', String(valor)), elemento('span', '', rotulo))));
  }

  function atualizarRelogios() {
    for (const el of document.querySelectorAll('.relogio[data-desde]')) {
      el.textContent = `${el.dataset.prefixo}${tempo(dados.agora - Number(el.dataset.desde))}`;
    }
  }

  function desenhar() {
    indicadores();
    lateral();
    detalhes();
    atividade();
    atualizarRelogios();
  }

  busca.addEventListener('input', () => {
    lateral();
    atualizarRelogios();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== busca) {
      e.preventDefault();
      busca.focus();
    }
    if (e.key === 'Escape') selecionar(undefined);
  });
  porId('recolher').addEventListener('click', (e) => {
    const fechado = porId('atividade').classList.toggle('recolhido');
    e.currentTarget.setAttribute('aria-expanded', String(!fechado));
    e.currentTarget.textContent = fechado ? '▴' : '▾';
  });

  return {
    atualizar(novos) {
      dados = novos;
      desenhar();
    },
    selecionar(id) {
      selecionada = id;
      desenhar();
    },
  };
}
