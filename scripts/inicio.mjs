// Início automático no Windows, só para o usuário atual (sem administrador).
//   npm run inicio:instalar     npm run inicio:remover
// Cria um valor em HKCU\...\Run. O `conhost --headless` roda o monitor sem janela de terminal.
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const CHAVE = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run';
export const NOME = 'MonitorDeAgentes';
// O Windows ignora entradas do Run com comando maior que isto.
const LIMITE = 260;

export function comandoDeInicio({ node, servidor, sistema }) {
  const comando = `"${join(sistema, 'System32', 'conhost.exe')}" --headless "${node}" "${servidor}" --titulos`;
  if (comando.length > LIMITE) throw new Error(`Comando de início longo demais (${comando.length} > ${LIMITE}): mova a pasta do monitor para um caminho menor.`);
  return comando;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const acao = process.argv[2];
  if (acao !== 'instalar' && acao !== 'remover') throw new Error('Use: instalar ou remover');
  if (process.platform !== 'win32') throw new Error('O início automático só está disponível no Windows.');
  const reg = (...args) => execFileSync('reg', args, { stdio: ['ignore', 'pipe', 'pipe'] });
  if (acao === 'instalar') {
    const comando = comandoDeInicio({
      node: process.execPath,
      servidor: fileURLToPath(new URL('../server.mjs', import.meta.url)),
      sistema: process.env.SystemRoot,
    });
    reg('add', CHAVE, '/v', NOME, '/t', 'REG_SZ', '/d', comando, '/f');
    console.log('Instalado: o monitor vai iniciar sozinho no próximo login, em http://localhost:4780.');
  } else {
    try {
      reg('query', CHAVE, '/v', NOME);
    } catch {
      console.log('O início automático não estava instalado.');
      process.exit(0);
    }
    reg('delete', CHAVE, '/v', NOME, '/f');
    console.log('Removido. Um monitor já aberto continua rodando até ser encerrado.');
  }
}
