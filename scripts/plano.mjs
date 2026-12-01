// Liga ou desliga a captura do percentual do plano: mexe SÓ em `statusLine` do settings.json do Claude Code.
//   npm run plano:instalar      npm run plano:remover
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('./statusline.mjs', import.meta.url)).replaceAll('\\', '/');
export const COMANDO = `node "${SCRIPT}"`;

/** Novo conteúdo do settings, ou o motivo para não mexer. */
export function planejar(settings, acao) {
  const atual = settings.statusLine;
  const nossa = atual?.command === COMANDO;
  if (acao === 'instalar') {
    if (nossa) return { aviso: 'Já está instalado.' };
    if (atual) return { aviso: 'Já existe uma statusline sua no settings.json; não foi alterada.' };
    return { settings: { ...settings, statusLine: { type: 'command', command: COMANDO } } };
  }
  if (!nossa) return { aviso: 'A statusline do monitor não está instalada; nada a remover.' };
  const { statusLine, ...resto } = settings;
  return { settings: resto };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const acao = process.argv[2];
  if (acao !== 'instalar' && acao !== 'remover') throw new Error('Use: instalar ou remover');
  const arquivo = join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude'), 'settings.json');
  const existe = existsSync(arquivo);
  // JSON inválido interrompe aqui, antes de qualquer gravação.
  const plano = planejar(existe ? JSON.parse(readFileSync(arquivo, 'utf8')) : {}, acao);
  if (plano.aviso) {
    console.log(plano.aviso);
  } else {
    if (existe) {
      const copia = `${arquivo}.monitor-backup-${new Date().toISOString().replace(/[:.]/g, '-')}`;
      copyFileSync(arquivo, copia);
      console.log(`Cópia de segurança: ${copia}`);
    }
    writeFileSync(arquivo, `${JSON.stringify(plano.settings, null, 2)}\n`);
    console.log(acao === 'instalar'
      ? 'Instalado. Abra uma sessão do Claude Code no terminal e envie uma mensagem para os percentuais aparecerem.'
      : 'Removido.');
  }
}
