// Rótulos e formatações usados pela cena e pelos painéis.
import { appearanceFromSeed, avatarCanvas, hash32 } from '/vendor/arte.js';

export const ESTADOS = {
  esperando: 'Esperando você',
  trabalhando: 'Trabalhando',
  shell: 'Aguardando comando',
  parado: 'Parado',
  desconhecido: 'Sem atividade recente',
};
export const ORDEM = Object.keys(ESTADOS);
export const AGENTES = { claude: 'Claude Code', codex: 'Codex' };

const NOMES = {
  f: ['Ana', 'Bia', 'Clara', 'Duda', 'Elisa', 'Flora', 'Giovana', 'Helena', 'Isabela', 'Joana', 'Lara', 'Marina', 'Nina', 'Olívia', 'Paula', 'Rafaela', 'Sofia', 'Tainá', 'Valéria', 'Yara'],
  m: ['André', 'Bruno', 'Caio', 'Davi', 'Enzo', 'Felipe', 'Gustavo', 'Heitor', 'Igor', 'Joaquim', 'Lucas', 'Mateus', 'Nicolas', 'Otávio', 'Pedro', 'Ricardo', 'Samuel', 'Thiago', 'Vicente', 'Yuri'],
};

/** Nome do personagem: derivado do id, então a sessão mantém o mesmo nome e rosto. */
export function personagem(id) {
  const seed = hash32(id);
  const lista = NOMES[appearanceFromSeed(seed).look];
  return { seed, nome: lista[(seed >>> 7) % lista.length] };
}

/** Cópia do avatar: o canvas em cache não pode estar em dois lugares da página. */
export function avatar(seed, escala = 2) {
  const original = avatarCanvas(seed, { scale: escala });
  const copia = document.createElement('canvas');
  copia.className = 'avatar';
  copia.width = original.width;
  copia.height = original.height;
  copia.getContext('2d').drawImage(original, 0, 0);
  return copia;
}

const FERRAMENTAS = [
  [/^(Bash|PowerShell|exec|shell|Monitor)/i, '▶️', 'Rodando comando'],
  [/^(Read|NotebookRead)$/i, '📖', 'Lendo arquivo'],
  [/^(Edit|NotebookEdit|apply_patch)/i, '✏️', 'Editando arquivo'],
  [/^Write$/i, '📝', 'Escrevendo arquivo'],
  [/^(Grep|Glob|ToolSearch)$/i, '🔎', 'Pesquisando'],
  [/^(Agent|Task|SendMessage|spawn_agent)/i, '👥', 'Delegando'],
  [/(web|browser|playwright)/i, '🌐', 'Navegando na web'],
  [/^AskUserQuestion$/i, '❓', 'Perguntando'],
  [/^(Todo|TaskCreate|TaskUpdate|update_plan)/i, '🗒️', 'Atualizando tarefas'],
  [/^wait/i, '⏳', 'Aguardando'],
  [/^mcp__/i, '🔌', 'Usando integração'],
];

/** Traduz o nome da ferramenta em uma frase curta (sem argumentos). */
export function descrever(ferramenta) {
  const achada = FERRAMENTAS.find(([padrao]) => padrao.test(ferramenta));
  return achada ? { icone: achada[1], texto: achada[2] } : { icone: '🔧', texto: ferramenta };
}

export function tempo(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  if (s < 60) return `${s} s`;
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  return `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min`;
}

/** O que a sessão está fazendo agora, em uma linha. */
export function situacao(s) {
  if (s.testando) return { icone: '🧪', texto: 'Testando' };
  if (s.estado === 'trabalhando' && s.acao) return descrever(s.acao);
  if (s.estado === 'esperando') return { icone: '✋', texto: s.pedido ?? 'Esperando você' };
  if (s.estado === 'shell') return { icone: '⏳', texto: 'Aguardando comando' };
  if (s.estado === 'parado') {
    return s.turnoMs ? { icone: '✅', texto: `Concluiu em ${tempo(s.turnoMs)}` } : { icone: '💤', texto: 'Parado' };
  }
  return { icone: s.estado === 'trabalhando' ? '⚙️' : '💤', texto: ESTADOS[s.estado] };
}

export function elemento(tag, classe, ...filhos) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  // append trata texto como texto: nada vindo dos arquivos é interpretado como HTML.
  el.append(...filhos.filter((f) => f !== undefined && f !== false && f !== ''));
  return el;
}
