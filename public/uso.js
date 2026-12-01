// Janela "Meu uso": tokens do Claude Code por período, dia, modelo e projeto.
import { elemento } from '/comum.js';

const INTERVALO_MS = 30_000;
const compacto = new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 });
const inteiro = new Intl.NumberFormat('pt-BR');

/** Tokens processados de fato; a leitura de cache aparece à parte por ser muito maior e mais barata. */
const novos = (x) => x.entrada + x.saida + x.cacheGravado;

function numero(valor) {
  const el = elemento('span', 'numero', compacto.format(valor));
  el.title = `${inteiro.format(valor)} tokens`;
  return el;
}

function periodo(titulo, x) {
  const item = (rotulo, valor) => [elemento('dt', '', rotulo), elemento('dd', '', numero(valor))];
  return elemento('div', 'periodo',
    elemento('h3', '', titulo),
    elemento('strong', 'grande', numero(novos(x))),
    elemento('span', 'fraco', `tokens · ${inteiro.format(x.respostas)} respostas`),
    elemento('dl', '', ...[
      item('Entrada', x.entrada), item('Saída', x.saida),
      item('Cache gravado', x.cacheGravado), item('Cache lido', x.cacheLido),
    ].flat()));
}

function tabela(titulo, cabecalho, linhas) {
  if (!linhas.length) return [elemento('h3', '', titulo), elemento('p', 'fraco', 'Sem uso no período.')];
  const maior = Math.max(...linhas.map((l) => novos(l.valores)), 1);
  const celula = (classe, conteudo) => elemento('td', classe, conteudo);
  return [
    elemento('h3', '', titulo),
    elemento('table', '',
      elemento('thead', '', elemento('tr', '',
        ...[cabecalho, '', 'Tokens', 'Saída', 'Cache lido'].map((c) => elemento('th', '', c)))),
      elemento('tbody', '', ...linhas.map(({ rotulo, valores }) => {
        const barra = elemento('progress', '');
        barra.max = maior;
        barra.value = novos(valores);
        barra.setAttribute('aria-hidden', 'true');
        return elemento('tr', '', celula('rotulo', rotulo), celula('barra', barra),
          celula('', numero(novos(valores))), celula('', numero(valores.saida)), celula('', numero(valores.cacheLido)));
      }))),
  ];
}

function conteudo(u) {
  const dia = (d) => new Date(d.inicio).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
  return [
    elemento('div', 'periodos',
      periodo('Últimas 5 horas', u.periodos.cincoHoras),
      periodo('Hoje', u.periodos.hoje),
      periodo('Últimos 7 dias', u.periodos.semana)),
    ...tabela('Por dia', 'Dia', u.dias.map((d) => ({ rotulo: dia(d), valores: d }))),
    ...tabela('Por modelo (7 dias)', 'Modelo', u.modelos.map((m) => ({ rotulo: m.nome, valores: m }))),
    ...tabela('Por projeto (7 dias)', 'Projeto', u.projetos.map((p) => ({ rotulo: p.nome, valores: p }))),
    elemento('p', 'fraco', 'Somado das transcrições do Claude Code nesta máquina. Tokens = entrada + saída + cache gravado. '
      + 'Não é o percentual do limite do plano, e não inclui o uso no site, no celular ou em outra máquina.'),
  ];
}

export function criarUso() {
  const janela = document.getElementById('uso');
  const corpo = document.getElementById('uso-corpo');
  const aviso = document.getElementById('uso-aviso');
  let temporizador;

  async function atualizar() {
    clearTimeout(temporizador);
    if (!janela.open) return;
    try {
      const resposta = await fetch('/api/uso', { signal: AbortSignal.timeout(60_000) });
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
      const uso = await resposta.json();
      corpo.replaceChildren(...conteudo(uso));
      aviso.textContent = `Atualizado às ${new Date(uso.agora).toLocaleTimeString('pt-BR')}`;
    } catch (erro) {
      console.warn(erro);
      aviso.textContent = 'Não foi possível ler o uso. Nova tentativa em instantes.';
    } finally {
      clearTimeout(temporizador);
      if (janela.open) temporizador = setTimeout(atualizar, INTERVALO_MS);
    }
  }

  function abrir() {
    if (janela.open) return;
    janela.showModal();
    if (!corpo.children.length) aviso.textContent = 'Somando o uso…';
    atualizar();
  }

  document.getElementById('abrir-uso').addEventListener('click', abrir);
  document.getElementById('plano').addEventListener('click', abrir);
  document.getElementById('fechar-uso').addEventListener('click', () => janela.close());
  janela.addEventListener('close', () => clearTimeout(temporizador));
  document.addEventListener('keydown', (e) => {
    const digitando = e.target instanceof HTMLInputElement;
    if (e.key.toLowerCase() === 'u' && !digitando && !e.ctrlKey && !e.metaKey && !e.altKey) abrir();
  });
}
