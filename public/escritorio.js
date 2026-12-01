// Cena em pixel art do escritório, com câmera (arrastar, zoom, clique no agente).
// A arte vem do Habblaud (MIT), ver vendor/habblaud/.
import {
  TILE, appearanceFromSeed, characterSprite, drawClock, drawFloor, drawRug, drawScreen, drawSouthWall,
  drawWallFace, drawWallTop, drawWindowView, furnitureSprites, hash32, iconSprite, poseFrameDuration, roomTheme,
} from '/vendor/arte.js';
import { personagem, situacao } from '/comum.js';
import { FOLGA, destino, estacaoEm, larguraIdeal, montarPlanta } from '/planta.js';
import { andar, comprimento, rota } from '/rota.js';

const QUADRO_MS = 120;
// Com alguém andando, a cena precisa de mais quadros para o movimento não saltar.
const QUADRO_ANDANDO_MS = 50;
const PASSO = { walk: 3, run: 5.5 }; // tiles por segundo
const ZOOM_MIN = 0.6;
const ZOOM_MAX = 6;
const POSES = {
  trabalhando: { pose: 'type', dir: 'up', tela: 'code' },
  shell: { pose: 'wait', dir: 'up', tela: 'progress', objeto: 'popcorn' },
  parado: { pose: 'sit', dir: 'up', tela: 'standby' },
  desconhecido: { pose: 'sleep', dir: 'up', tela: 'off' },
  esperando: { pose: 'raise_hand', dir: 'down', tela: 'alert', emPe: true },
};

function sprite(ctx, s, x, y) {
  ctx.drawImage(s.canvas, Math.round(x - s.ax), Math.round(y - s.ay));
}

/** Área dinâmica de um sprite (tela, vidro, mostrador) já em coordenadas do mundo. */
function area(s, nome, x, y) {
  const r = s.rects?.[nome];
  return r && { x: Math.round(x - s.ax) + r.x, y: Math.round(y - s.ay) + r.y, w: r.w, h: r.h };
}

/** Móvel de chão pelo tile do canto superior esquerdo; a âncora é o centro da base. */
function movel(ctx, tipo, tx, ty, larguraTiles = 1, variante, seed = 0) {
  const s = furnitureSprites(tipo, variante, 0, { seed });
  const x = (tx + larguraTiles / 2) * TILE;
  const y = (ty + 1) * TILE;
  sprite(ctx, s.base, x, y);
  if (s.front) sprite(ctx, s.front, x, y);
}

const limitar = (v, min, max) => Math.min(max, Math.max(min, v));
const chaveDaSala = (sala) => `${sala.tipo}:${sala.nome}`;

export function criarEscritorio(canvas, { aoClicar }) {
  const ctx = canvas.getContext('2d');
  const fundo = document.createElement('canvas');
  const gramado = document.createElement('canvas');
  gramado.width = gramado.height = 8 * TILE;
  drawFloor(gramado.getContext('2d'), 'grass', 0, 0, gramado.width, gramado.height, { seed: 1 });
  const grama = ctx.createPattern(gramado, 'repeat');
  const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');

  // zoom: pixels de tela por pixel do mundo; x, y: posição na tela do canto (0, 0) do mundo.
  const camera = { zoom: 2, x: 0, y: 0 };
  /** Enquanto o usuário não mexe na câmera, ela se reajusta sozinha. */
  let automatica = true;
  let sessoes = [];
  let planta;
  let assinatura = '';
  let selecionada;
  let ultimoQuadro = 0;
  let ultimoPasso = 0;
  let janelas = [];
  /** Quem está a caminho: id → { origem, percorrido, pose, total, x, y, dir, estacao }. */
  const viagens = new Map();

  function paredes(g, sala, tema) {
    const [x, y, w, h] = [sala.x, sala.y, sala.w, sala.h].map((v) => v * TILE);
    drawWallFace(g, x, y, w, tema.wall);
    drawWallTop(g, x, y, 4, h, tema.wall);
    drawWallTop(g, x + w - 4, y, 4, h, tema.wall);
    drawSouthWall(g, x, y + h - TILE, w, tema.wall, { doorways: [{ x: x + w / 2 - TILE, w: TILE * 2 }] });
  }

  function naParede(g, tipo, sala, deslocamento, variante) {
    const s = furnitureSprites(tipo, variante).base;
    const x = (sala.x + deslocamento) * TILE;
    const y = (sala.y + 2) * TILE;
    // O céu é desenhado a cada quadro, por baixo do batente da janela.
    if (tipo === 'window') janelas.push({ s, x, y, seed: sala.x * 31 + sala.y });
    sprite(g, s, x, y);
    return area(s, 'face', x, y);
  }

  /** Corredor no topo, vãos entre as colunas e a faixa abaixo de cada sala. */
  function corredores(g) {
    const piso = (x, y, w, h) => drawFloor(g, 'concrete', x * TILE, y * TILE, w * TILE, h * TILE, { seed: 7 });
    const esquerda = planta.colunasX[0] - FOLGA;
    const direita = planta.colunasX.at(-1) + planta.salas[0].w + FOLGA;
    piso(esquerda, 0, direita - esquerda, FOLGA);
    for (const x of [...planta.colunasX, direita]) piso(x - FOLGA, FOLGA, FOLGA, planta.altura - FOLGA);
    for (const sala of planta.salas) piso(sala.x, sala.y + sala.h, sala.w, FOLGA);
  }

  const tapeteDaMesa = (g, m, cor, seed) => drawRug(g, (m.tx - 0.75) * TILE, (m.ty - 0.5) * TILE, 3.5 * TILE, 2.75 * TILE, cor, seed);

  function mobiliarCopa(g, sala, piso, tema, seed) {
    naParede(g, 'window', sala, 6);
    ['counter', 'coffee_machine', 'counter_sink', 'microwave', 'counter'].forEach((tipo, i) => movel(g, tipo, sala.x + 1 + i, piso));
    movel(g, 'vending_machine', sala.x + 11, piso);
    movel(g, 'fridge', sala.x + 12, piso);
    drawRug(g, (sala.x + 7) * TILE, (piso + 2) * TILE, 6 * TILE, 4 * TILE, tema.accent, seed);
    movel(g, 'sofa', sala.x + 8, piso + 2, 3, 'down');
    movel(g, 'coffee_table', sala.x + 8.5, piso + 4, 2);
    movel(g, 'cafe_table', sala.x + 3, piso + 3);
    movel(g, 'cafe_chair', sala.x + 2, piso + 3, 1, 'right');
    movel(g, 'cafe_chair', sala.x + 4, piso + 3, 1, 'left');
    movel(g, 'plant_tall', sala.x + 1, piso + 5, 1, 'monstera');
    movel(g, 'beanbag', sala.x + 12, piso + 4, 1, 'red');
  }

  function mobiliarTestes(g, sala, piso, seed) {
    naParede(g, 'whiteboard', sala, 7);
    movel(g, 'filing_cabinet', sala.x + 1, piso);
    movel(g, 'printer', sala.x + 2, piso);
    movel(g, 'water_cooler', sala.x + 4.5, piso);
    movel(g, 'binder_shelf', sala.x + 11, piso);
    movel(g, 'binder_shelf', sala.x + 12, piso);
    for (const bancada of sala.bancadas) tapeteDaMesa(g, bancada, '#2f9e8f', seed);
  }

  function desenharFundo() {
    fundo.width = planta.largura * TILE;
    fundo.height = planta.altura * TILE;
    const g = fundo.getContext('2d');
    janelas = [];
    corredores(g);
    for (const sala of planta.salas) {
      const seed = hash32(sala.nome);
      const tema = roomTheme(seed);
      const piso = sala.y + 2;
      const [x, y, w, h] = [sala.x, piso, sala.w, sala.h - 2].map((v) => v * TILE);
      if (sala.tipo === 'projeto') drawFloor(g, 'carpet', x, y, w, h, { seed, tint: tema.carpet, tint2: tema.carpet2 });
      else drawFloor(g, sala.tipo === 'copa' ? 'tile_check' : 'tile_white', x, y, w, h, { seed });
      paredes(g, sala, tema);
      sala.relogio = naParede(g, 'clock', sala, 10.5);
      naParede(g, 'window', sala, 2.5);

      if (sala.tipo === 'copa') mobiliarCopa(g, sala, piso, tema, seed);
      else if (sala.tipo === 'teste') mobiliarTestes(g, sala, piso, seed);
      else {
        naParede(g, 'poster', sala, 9, ['code', 'coffee', 'rocket', 'cat'][seed % 4]);
        for (const e of sala.estacoes) tapeteDaMesa(g, e.mesa, tema.accent, seed);
        movel(g, 'plant_tall', sala.x + 0.5, piso, 1, ['palm', 'ficus', 'monstera'][seed % 3]);
        movel(g, 'water_cooler', sala.x + 4.5, piso);
        movel(g, 'bookshelf', sala.x + 11, piso, 2);
      }
    }
  }

  function marcar(x, y) {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(x, y, 13, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  function personagemNaCena(id, x, y, pose, dir, t, extras = {}) {
    sprite(ctx, characterSprite({
      appearance: appearanceFromSeed(personagem(id).seed),
      dir,
      pose,
      frame: Math.floor(t / poseFrameDuration(pose)),
      ...extras,
    }), x, y);
  }

  /** Mesa com cadeira; sem `sessao`, fica vazia com a tela apagada. */
  function desenharMesa(m, tema, sessao, t) {
    const p = sessao ? (POSES[sessao.estado] ?? POSES.desconhecido) : undefined;
    const seed = sessao ? hash32(sessao.id) : m.tx * 31 + m.ty;
    const cx = m.x * TILE;
    const mesa = furnitureSprites('desk', tema.deskVariant, 0, { seed });
    const cadeira = furnitureSprites('office_chair', tema.chairVariant);
    const baseMesa = (m.ty + 1) * TILE;
    const base = m.y * TILE;
    // Quem espera levanta da cadeira e fica ao lado, de frente, para ser visto.
    const bx = p?.emPe ? cx + TILE : cx;
    if (sessao && sessao.id === selecionada) marcar(bx, base - 3);

    sprite(ctx, mesa.base, cx, baseMesa);
    const tela = area(mesa.base, 'screen', cx, baseMesa);
    // Na sala de testes a tela mostra o terminal rodando.
    if (tela) drawScreen(ctx, tela, !p ? 'off' : m.sala.tipo === 'teste' ? 'terminal' : p.tela, t, seed);
    sprite(ctx, cadeira.base, cx, base);
    if (sessao) personagemNaCena(sessao.id, bx, base - 2, p.pose, p.dir, t, { held: p.objeto, seated: !p.emPe });
    if (cadeira.front && !p?.emPe) sprite(ctx, cadeira.front, cx, base);

    const icone = {
      esperando: 'alert',
      desconhecido: 'zzz',
      shell: Math.floor(t / 900) % 2 ? 'hourglass' : 'hourglass_flip',
    }[sessao?.estado];
    if (icone) sprite(ctx, iconSprite(icone), bx + 10, base - 20 - (Math.floor(t / 400) % 2));
  }

  /** Personagem descansando na copa: sentado, cochilando ou tomando café em pé. */
  function descansando({ sessao, lugar }, t) {
    const x = lugar.x * TILE;
    const y = lugar.y * TILE;
    const dormindo = sessao.estado === 'desconhecido';
    const emPe = lugar.tipo === 'cafe';
    if (sessao.id === selecionada) marcar(x, y - 1);
    personagemNaCena(sessao.id, x, y, emPe ? 'drink' : dormindo ? 'sleep' : 'sit', lugar.dir ?? 'down', t,
      { held: emPe || lugar.tipo === 'cadeira' ? 'coffee' : 'none', seated: !emPe });
    if (dormindo) sprite(ctx, iconSprite('zzz'), x + 10, y - 20 - (Math.floor(t / 400) % 2));
  }

  const estacoes = () => planta.salas.flatMap((s) => s.estacoes);

  // O lugar de onde se partiu é guardado relativo à sala, para acompanhar a sala se ela mudar de posição.
  function relativo(l) {
    const { sala, x, y, saida } = l;
    return { chave: chaveDaSala(sala), x: x - sala.x, y: y - sala.y, saida: saida.map(([a, b]) => [a - sala.x, b - sala.y]) };
  }

  function absoluto(r) {
    const sala = planta.salas.find((s) => chaveDaSala(s) === r.chave);
    return sala && { sala, x: r.x + sala.x, y: r.y + sala.y, saida: r.saida.map(([a, b]) => [a + sala.x, b + sala.y]) };
  }

  /** Começa a caminhada de quem mudou de lugar; voltando atrás no meio do caminho, dá meia-volta. */
  function partir(sessao, anterior) {
    const pose = sessao.onde !== 'copa' && sessao.estado === 'trabalhando' ? 'run' : 'walk';
    const atual = viagens.get(sessao.id);
    const voltando = atual?.total && atual.origem.onde === sessao.onde;
    viagens.set(sessao.id, {
      origem: anterior,
      percorrido: voltando ? Math.max(0, atual.total - atual.percorrido) : 0,
      pose,
    });
  }

  /** Avança cada viagem; quem chega sai da lista. As posições valem para o desenho, o clique e a câmera. */
  function mover(agora) {
    // Depois de a aba ficar escondida o intervalo é grande: a viagem simplesmente termina.
    const segundos = ultimoPasso ? (agora - ultimoPasso) / 1000 : 0;
    ultimoPasso = agora;
    if (!viagens.size) return;
    const porId = new Map(estacoes().map((e) => [e.sessao.id, e]));
    for (const [id, v] of viagens) {
      const e = porId.get(id);
      const origem = e && absoluto(v.origem);
      // Sala de origem que sumiu (ou sessão encerrada): troca direta.
      if (!origem || origem.sala === e.lugar.sala) {
        viagens.delete(id);
        continue;
      }
      // Recalculado a cada quadro: se as salas mudarem de lugar, o caminho acompanha.
      const caminho = rota(origem, e.lugar);
      v.percorrido += segundos * PASSO[v.pose];
      Object.assign(v, andar(caminho, v.percorrido), { estacao: e, total: comprimento(caminho) });
      if (v.fim) viagens.delete(id);
    }
  }

  function caminhante(id, v, t) {
    const x = v.x * TILE;
    const y = v.y * TILE;
    if (id === selecionada) marcar(x, y - 1);
    personagemNaCena(id, x, y, v.pose, v.dir, t);
  }

  /** Etiqueta em pixels de tela (texto nítido), centrada em um ponto do mundo. */
  function etiqueta(texto, x, y, { fundoCor = '#1c2028e6', cor = '#ffffff', larguraMax = 60, borda } = {}) {
    const fonte = limitar(camera.zoom * 4.5, 10, 13);
    ctx.font = `600 ${fonte}px system-ui, sans-serif`;
    const limite = Math.max(70, larguraMax * camera.zoom);
    let curto = texto;
    while (curto.length > 1 && ctx.measureText(curto).width > limite) curto = `${curto.slice(0, -2)}…`;
    const w = Math.ceil(ctx.measureText(curto).width) + 14;
    const h = fonte + 8;
    const px = Math.round(camera.x + x * camera.zoom - w / 2);
    const py = Math.round(camera.y + y * camera.zoom - h / 2);
    ctx.fillStyle = fundoCor;
    ctx.beginPath();
    ctx.roundRect(px, py, w, h, h / 2);
    ctx.fill();
    if (borda) {
      ctx.strokeStyle = borda;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.fillStyle = cor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(curto, px + w / 2, py + h / 2 + 0.5);
  }

  function legendaDoPersonagem({ sessao: s, lugar }) {
    const alerta = s.estado === 'esperando';
    const escolhida = s.id === selecionada;
    // Afastado demais, os textos se atropelam: ficam só quem chama atenção e o selecionado.
    if (camera.zoom < 1.2 && !alerta && !escolhida) return;
    const x = lugar.x * TILE;
    const y = lugar.y * TILE;
    const borda = escolhida && '#38bdf8';
    const nome = personagem(s.id).nome;
    if (lugar.tipo !== 'mesa') {
      // Na copa os lugares são próximos: só o nome, alternando acima e abaixo no sofá.
      etiqueta(nome, x, y + (lugar.nomeAcima ? -32 : 6), { borda, larguraMax: 28 });
      return;
    }
    etiqueta(`${s.agente === 'codex' ? 'X' : 'C'} · ${nome}`, x, y + 8, { borda });
    if (!['esperando', 'trabalhando', 'shell'].includes(s.estado)) return;
    const agora = situacao(s);
    etiqueta(`${agora.icone} ${agora.texto}`, x, y - 2 * TILE - 24,
      alerta ? { fundoCor: '#f59e0b', cor: '#1b1e24', larguraMax: 110 } : { fundoCor: '#fffffff2', cor: '#1b1e24' });
  }

  function legendas() {
    for (const sala of planta.salas) {
      const total = planta.ocupacao[sala.tipo] ?? sala.estacoes.length;
      etiqueta(total ? `${sala.nome} · ${total}` : sala.nome, (sala.x + sala.w / 2) * TILE, sala.y * TILE + 4, { larguraMax: sala.w * TILE - 16 });
    }
    for (const e of estacoes()) if (!viagens.has(e.sessao.id)) legendaDoPersonagem(e);
    // O nome acompanha quem está andando.
    for (const [id, v] of viagens) {
      if (v.estacao) etiqueta(personagem(id).nome, v.x * TILE, v.y * TILE + 6, { borda: id === selecionada && '#38bdf8', larguraMax: 40 });
    }
  }

  function desenhar(t) {
    if (!planta || !canvas.width) return;
    mover(performance.now());
    const densidade = devicePixelRatio || 1;
    const escala = camera.zoom * densidade;
    ctx.setTransform(escala, 0, 0, escala, Math.round(camera.x * densidade), Math.round(camera.y * densidade));
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = grama;
    ctx.fillRect(-camera.x / camera.zoom - 2, -camera.y / camera.zoom - 2, canvas.clientWidth / camera.zoom + 4, canvas.clientHeight / camera.zoom + 4);
    ctx.drawImage(fundo, 0, 0);
    const agora = new Date();
    for (const j of janelas) {
      const vidro = area(j.s, 'glass', j.x, j.y);
      if (!vidro) continue;
      drawWindowView(ctx, vidro, agora.getHours() + agora.getMinutes() / 60, t, j.seed);
      sprite(ctx, j.s, j.x, j.y);
    }

    const parados = estacoes().filter((e) => !viagens.has(e.sessao.id));
    const naSalaDeTestes = new Map(parados.filter((e) => e.lugar.sala.tipo === 'teste').map((e) => [`${e.lugar.tx},${e.lugar.ty}`, e.sessao]));
    for (const sala of planta.salas) {
      if (sala.relogio) drawClock(ctx, sala.relogio, agora);
      const tema = roomTheme(hash32(sala.nome));
      // A mesa própria fica vazia quando o dono está em outra sala ou a caminho.
      for (const e of sala.estacoes) {
        const presente = e.lugar === e.mesa && !viagens.has(e.sessao.id);
        desenharMesa(e.mesa, tema, presente ? e.sessao : undefined, t);
      }
      for (const b of sala.bancadas ?? []) desenharMesa(b, tema, naSalaDeTestes.get(`${b.tx},${b.ty}`), t);
    }
    // Depois de todas as salas, para a copa não ser desenhada por cima de quem está nela.
    for (const e of parados) if (e.lugar.sala.tipo === 'copa') descansando(e, t);
    // De cima para baixo, para quem está mais à frente cobrir quem está atrás.
    for (const [id, v] of [...viagens].sort((a, b) => a[1].y - b[1].y)) if (v.estacao) caminhante(id, v, t);
    // Legendas por último e em coordenadas de tela: nada passa por cima do texto.
    ctx.setTransform(densidade, 0, 0, densidade, 0, 0);
    legendas();
  }

  const redesenharJa = () => desenhar(semMovimento.matches ? 0 : performance.now());

  /** Área do canvas que não está coberta pelos painéis. */
  function areaLivre() {
    const base = canvas.getBoundingClientRect();
    const livre = { x0: 0, y0: 0, x1: base.width, y1: base.height };
    const medir = (id) => {
      const r = document.getElementById(id).getBoundingClientRect();
      return r.width ? r : undefined;
    };
    const lateral = medir('lateral');
    const detalhe = medir('detalhe');
    if (base.width <= 800) {
      const painel = detalhe ?? lateral;
      if (painel) livre.y1 = painel.top - base.top;
    } else {
      if (lateral) livre.x0 = lateral.right - base.left;
      if (detalhe) livre.x1 = detalhe.left - base.left;
      const atividade = medir('atividade');
      if (atividade) livre.y1 = atividade.top - base.top;
    }
    return livre;
  }

  function enquadrar() {
    automatica = true;
    if (!planta) return;
    const { x0, y0, x1, y1 } = areaLivre();
    const largura = planta.largura * TILE;
    const altura = planta.altura * TILE;
    const cabe = Math.min((x1 - x0) / largura, (y1 - y0) / altura);
    // Passos de 0,25 mantêm o pixel art regular.
    camera.zoom = limitar(Math.floor(cabe * 4) / 4, ZOOM_MIN, ZOOM_MAX);
    camera.x = (x0 + x1 - largura * camera.zoom) / 2;
    camera.y = (y0 + y1 - altura * camera.zoom) / 2;
    redesenharJa();
  }

  function zoom(fator, px, py) {
    const livre = areaLivre();
    const cx = px ?? (livre.x0 + livre.x1) / 2;
    const cy = py ?? (livre.y0 + livre.y1) / 2;
    const novo = limitar(camera.zoom * fator, ZOOM_MIN, ZOOM_MAX);
    camera.x = cx - ((cx - camera.x) * novo) / camera.zoom;
    camera.y = cy - ((cy - camera.y) * novo) / camera.zoom;
    camera.zoom = novo;
    automatica = false;
    redesenharJa();
  }

  function centralizar(id) {
    const e = planta && estacoes().find((x) => x.sessao.id === id);
    if (!e) return;
    const { x0, y0, x1, y1 } = areaLivre();
    automatica = false;
    camera.zoom = Math.max(camera.zoom, 3);
    const alvo = viagens.get(id)?.estacao ? viagens.get(id) : e.lugar;
    camera.x = (x0 + x1) / 2 - alvo.x * TILE * camera.zoom;
    camera.y = (y0 + y1) / 2 - (alvo.y - 1) * TILE * camera.zoom;
    redesenharJa();
  }

  function montar() {
    if (!canvas.clientWidth) return;
    planta = montarPlanta(sessoes, larguraIdeal(sessoes, canvas.clientWidth / canvas.clientHeight));
    desenharFundo();
    if (automatica) enquadrar();
    else redesenharJa();
  }

  function redimensionar() {
    if (!canvas.clientWidth) return;
    const densidade = devicePixelRatio || 1;
    canvas.width = Math.round(canvas.clientWidth * densidade);
    canvas.height = Math.round(canvas.clientHeight * densidade);
    montar();
  }

  // ---------- ponteiro: arrastar move a câmera; clique sem arrastar seleciona ----------
  function sob(evento) {
    if (!planta) return undefined;
    const x = (evento.offsetX - camera.x) / camera.zoom;
    const y = (evento.offsetY - camera.y) / camera.zoom;
    for (const v of viagens.values()) {
      if (v.estacao && Math.abs(x - v.x * TILE) < TILE / 2 && y >= v.y * TILE - 28 && y < v.y * TILE + 12) return v.estacao;
    }
    const e = estacaoEm(planta, x, y, TILE);
    // O lugar de quem ainda está andando está vazio.
    return e && !viagens.has(e.sessao.id) ? e : undefined;
  }
  let arrasto;
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    arrasto = { x: e.clientX, y: e.clientY, cx: camera.x, cy: camera.y, moveu: false };
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!arrasto) {
      canvas.classList.toggle('sobre-agente', Boolean(sob(e)));
      return;
    }
    const dx = e.clientX - arrasto.x;
    const dy = e.clientY - arrasto.y;
    if (!arrasto.moveu && Math.hypot(dx, dy) < 5) return;
    arrasto.moveu = true;
    automatica = false;
    canvas.classList.add('arrastando');
    camera.x = arrasto.cx + dx;
    camera.y = arrasto.cy + dy;
    redesenharJa();
  });
  canvas.addEventListener('pointerup', (e) => {
    if (arrasto && !arrasto.moveu) aoClicar(sob(e)?.sessao.id);
    arrasto = undefined;
    canvas.classList.remove('arrastando');
  });
  canvas.addEventListener('pointercancel', () => {
    arrasto = undefined;
    canvas.classList.remove('arrastando');
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.offsetX, e.offsetY);
  }, { passive: false });

  function ciclo(t) {
    requestAnimationFrame(ciclo);
    const intervalo = viagens.size ? QUADRO_ANDANDO_MS : QUADRO_MS;
    if (t - ultimoQuadro < intervalo || !canvas.clientWidth) return;
    ultimoQuadro = t;
    desenhar(semMovimento.matches ? 0 : t);
  }

  new ResizeObserver(redimensionar).observe(canvas);
  requestAnimationFrame(ciclo);

  return {
    atualizar(novas, agora) {
      const antes = new Map((planta ? estacoes() : []).map((e) => [e.sessao.id, { onde: e.sessao.onde, ...relativo(e.lugar) }]));
      sessoes = novas.map((s) => ({ ...s, onde: destino(s, agora) }));
      // Só anda quem já estava na tela e trocou de lugar; com movimento reduzido, a troca é direta.
      if (semMovimento.matches) viagens.clear();
      else {
        for (const s of sessoes) {
          const anterior = antes.get(s.id);
          if (anterior && anterior.onde !== s.onde) partir(s, anterior);
        }
      }
      // A planta (e o fundo) só é refeita quando muda quem está em qual projeto ou em qual lugar.
      const nova = JSON.stringify(sessoes.map((s) => `${s.projeto}/${s.id}/${s.onde}`).sort());
      if (nova !== assinatura || !planta) {
        assinatura = nova;
        montar();
        // Os painéis são preenchidos depois desta chamada; reajusta quando já têm o tamanho final.
        requestAnimationFrame(() => automatica && enquadrar());
        return;
      }
      const porId = new Map(sessoes.map((s) => [s.id, s]));
      for (const e of estacoes()) e.sessao = porId.get(e.sessao.id) ?? e.sessao;
    },
    selecionar(id) {
      selecionada = id;
      requestAnimationFrame(() => (automatica ? enquadrar() : redesenharJa()));
    },
    centralizar: (id) => requestAnimationFrame(() => centralizar(id)),
    enquadrar,
    zoom,
    redimensionar,
  };
}
