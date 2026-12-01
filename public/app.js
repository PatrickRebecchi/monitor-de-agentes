// Busca os dados e distribui para a cena e os painéis (Escritório) ou para os cartões (Lista).
import { AGENTES, ESTADOS, ORDEM, elemento, tempo } from '/comum.js';
import { criarEscritorio } from '/escritorio.js';
import { criarPaineis } from '/paineis.js';
import { desenharPlano } from '/plano.js';
import { criarUso } from '/uso.js';

const INTERVALO_MS = 3000;
const CHAVE_VISAO = 'visao';

const porId = (id) => document.getElementById(id);
const canvas = porId('cena');
const lista = porId('sessoes');
const resumo = porId('resumo');
const botoes = [...document.querySelectorAll('[data-visao]')];

let selecionada;
function selecionar(id, centralizar = false) {
  selecionada = id;
  paineis.selecionar(id);
  escritorio.selecionar(id);
  if (id && centralizar) escritorio.centralizar(id);
}

const escritorio = criarEscritorio(canvas, { aoClicar: (id) => selecionar(id) });
const paineis = criarPaineis({ selecionar, centralizar: (id) => escritorio.centralizar(id) });

function cartao(s, agora) {
  return elemento('article', `cartao ${s.estado}`,
    elemento('div', 'topo', elemento('span', `agente ${s.agente}`, AGENTES[s.agente]),
      elemento('span', '', s.desde ? `há ${tempo(agora - s.desde)}` : '')),
    elemento('h2', '', s.projeto),
    s.titulo && elemento('p', 'tarefa', s.titulo),
    s.nome && elemento('p', 'nome', s.nome),
    elemento('p', 'estado', ESTADOS[s.estado]),
    s.testando && elemento('p', 'detalhe', '🧪 Rodando testes ou auditoria'),
    s.pedido && elemento('p', 'pedido', `✋ ${s.pedido}`),
    s.esperando && elemento('p', 'detalhe', s.esperando),
    s.acao && elemento('p', 'detalhe', `Última ferramenta: ${s.acao}`));
}

function desenhar(dados) {
  const { agora, sessoes } = dados;
  const esperando = sessoes.filter((s) => s.estado === 'esperando').length;
  const total = `${sessoes.length} ${sessoes.length === 1 ? 'sessão' : 'sessões'}`;
  // Só troca o texto quando muda, para o leitor de tela não repetir o aviso a cada leitura.
  const texto = esperando ? `${total} · ${esperando} esperando você` : total;
  if (resumo.textContent !== texto) resumo.textContent = texto;
  document.title = esperando ? `(${esperando}) Monitor de agentes` : 'Monitor de agentes';

  if (selecionada && !sessoes.some((s) => s.id === selecionada)) selecionar(undefined);
  desenharPlano(porId('plano'), dados.limites, agora);
  document.body.classList.toggle('com-plano', Boolean(dados.limites));
  escritorio.atualizar(sessoes, agora);
  paineis.atualizar(dados);

  const ordenadas = [...sessoes].sort((a, b) => ORDEM.indexOf(a.estado) - ORDEM.indexOf(b.estado) || a.projeto.localeCompare(b.projeto));
  lista.replaceChildren(...(ordenadas.length
    ? ordenadas.map((s) => cartao(s, agora))
    : [elemento('p', 'vazio', 'Nenhuma sessão ativa. Abra o Claude Code ou o Codex em qualquer projeto.')]));
}

function escolherVisao(visao) {
  for (const b of botoes) b.setAttribute('aria-pressed', String(b.dataset.visao === visao));
  document.body.className = visao;
  if (visao === 'escritorio') escritorio.redimensionar();
}

for (const b of botoes) {
  b.addEventListener('click', () => {
    localStorage.setItem(CHAVE_VISAO, b.dataset.visao);
    escolherVisao(b.dataset.visao);
  });
}
porId('aproximar').addEventListener('click', () => escritorio.zoom(1.25));
porId('afastar').addEventListener('click', () => escritorio.zoom(0.8));
porId('enquadrar').addEventListener('click', () => escritorio.enquadrar());

async function atualizar() {
  try {
    const resposta = await fetch('/api/sessoes', { signal: AbortSignal.timeout(10_000) });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    desenhar(await resposta.json());
    document.body.classList.remove('offline');
  } catch (erro) {
    console.warn(erro);
    resumo.textContent = 'Sem resposta do monitor. Os dados podem estar desatualizados.';
    document.body.classList.add('offline');
  } finally {
    setTimeout(atualizar, INTERVALO_MS);
  }
}

criarUso();
escolherVisao(localStorage.getItem(CHAVE_VISAO) === 'lista' ? 'lista' : 'escritorio');
atualizar();
