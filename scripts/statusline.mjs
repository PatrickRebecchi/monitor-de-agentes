// Comando de statusline do Claude Code: guarda os percentuais do plano para o monitor e os mostra no terminal.
// Qualquer falha é silenciosa: o statusline nunca pode atrapalhar a sessão.
import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { text } from 'node:stream/consumers';
import { ARQUIVO_LIMITES, limitesDe } from '../lib/limites.mjs';

try {
  const limites = limitesDe(JSON.parse(await text(process.stdin)).rate_limits);
  if (limites) {
    mkdirSync(dirname(ARQUIVO_LIMITES), { recursive: true });
    // Várias sessões escrevem ao mesmo tempo: grava num temporário próprio e troca de uma vez.
    const temporario = `${ARQUIVO_LIMITES}.${process.pid}.tmp`;
    writeFileSync(temporario, JSON.stringify({ capturadoEm: Date.now(), ...limites }));
    renameSync(temporario, ARQUIVO_LIMITES);
    const partes = [['5h', limites.cincoHoras], ['semana', limites.semana]]
      .filter(([, janela]) => janela)
      .map(([nome, janela]) => `${nome} ${Math.round(janela.percentual)}%`);
    console.log(partes.join(' · '));
  }
} catch {
  // sem dados utilizáveis: não imprime nada
}
