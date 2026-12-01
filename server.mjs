import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lerSessoesClaude } from './lib/claude.mjs';
import { lerSessoesCodex } from './lib/codex.mjs';
import { lerLimites } from './lib/limites.mjs';
import { criarLeitorDeUso } from './lib/uso.mjs';

// Só a própria máquina. Não é configurável de propósito: a API não tem login.
export const ENDERECO = '127.0.0.1';
const PORTA_PADRAO = 4780;

const PUBLICO = join(fileURLToPath(new URL('.', import.meta.url)), 'public');
// Lista fechada: o caminho pedido nunca é usado para montar um caminho de arquivo.
const ESTATICOS = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/escritorio.js': ['escritorio.js', 'text/javascript; charset=utf-8'],
  '/comum.js': ['comum.js', 'text/javascript; charset=utf-8'],
  '/paineis.js': ['paineis.js', 'text/javascript; charset=utf-8'],
  '/uso.js': ['uso.js', 'text/javascript; charset=utf-8'],
  '/plano.js': ['plano.js', 'text/javascript; charset=utf-8'],
  '/rota.js': ['rota.js', 'text/javascript; charset=utf-8'],
  '/planta.js': ['planta.js', 'text/javascript; charset=utf-8'],
  '/vendor/arte.js': ['vendor/arte.js', 'text/javascript; charset=utf-8'],
  '/style.css':['style.css', 'text/css; charset=utf-8'],
};
const CABECALHOS = {
  'Content-Security-Policy': "default-src 'self'; img-src data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Cache-Control': 'no-store',
};

const pastaClaude = (env) => env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude');

export function lerSessoes(env = process.env, { titulos = false } = {}) {
  const claude = pastaClaude(env);
  const codex = env.CODEX_HOME || join(homedir(), '.codex');
  return [...lerSessoesClaude(claude, { titulos }), ...lerSessoesCodex(codex)];
}

export function criarServidor({ ler = lerSessoes, limites = lerLimites, lerUso = criarLeitorDeUso(pastaClaude(process.env)) } = {}) {
  return createServer(async (req, res) => {
    const responder = (status, corpo, tipo = 'text/plain; charset=utf-8') => {
      res.writeHead(status, { ...CABECALHOS, 'Content-Type': tipo });
      res.end(req.method === 'HEAD' ? undefined : corpo);
    };
    try {
      // Host diferente do local indica DNS rebinding: um site externo apontando o próprio nome para 127.0.0.1.
      const porta = req.socket.localPort;
      if (req.headers.host !== `127.0.0.1:${porta}` && req.headers.host !== `localhost:${porta}`) {
        return responder(403, 'Host não permitido');
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') return responder(405, 'Somente leitura');
      const caminho = req.url.split('?')[0];
      if (caminho === '/api/sessoes') {
        return responder(200, JSON.stringify({ agora: Date.now(), sessoes: ler(), limites: limites() }), 'application/json; charset=utf-8');
      }
      if (caminho === '/api/uso') {
        return responder(200, JSON.stringify(await lerUso()), 'application/json; charset=utf-8');
      }
      if (!Object.hasOwn(ESTATICOS, caminho)) return responder(404, 'Não encontrado');
      const [arquivo, tipo] = ESTATICOS[caminho];
      return responder(200, readFileSync(join(PUBLICO, arquivo)), tipo);
    } catch (erro) {
      console.error(erro);
      return responder(500, 'Erro interno');
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const porta = Number(process.env.MONITOR_PORT || PORTA_PADRAO);
  // O título resume a conversa: só vai à tela quando pedido, porque a API não tem login.
  const titulos = process.argv.includes('--titulos');
  const servidor = criarServidor({ ler: () => lerSessoes(process.env, { titulos }) });
  servidor.on('error', (erro) => {
    if (erro.code !== 'EADDRINUSE') throw erro;
    console.error(`A porta ${porta} já está em uso. Se o monitor já está aberto, acesse http://localhost:${porta}; senão, defina MONITOR_PORT com outra porta.`);
    process.exitCode = 1;
  });
  servidor.listen(porta, ENDERECO, () => console.log(`Monitor em http://localhost:${porta}`));
}
