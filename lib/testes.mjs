// A sessão está rodando testes ou auditoria? Os argumentos são olhados aqui, mas só sai verdadeiro ou falso.
import { eventosDoFim, instante } from './arquivos.mjs';

/** Depois de um comando rápido, o personagem ainda fica um tempo na sala de testes. */
export const PERMANENCIA_MS = 60_000;

// Só vale o executor chamado como comando (no início ou depois de ; & | ou quebra de linha): citar
// "npm test" em uma busca ou mensagem não conta.
const COMANDO = /(?:^|[;&|\n(]\s*)(?:(?:npx|pnpm exec)\s+)?(?:(?:npm|pnpm|yarn)(?:\s+run)?\s+(?:test|audit)(?![\w-])|(?:vitest|jest|pytest)(?![\w-])|node\s+--test(?![\w-])|(?:ng|playwright|go|dotnet)\s+test(?![\w-])|cargo\s+(?:test|audit)(?![\w-])|(?:\.[\\/])?(?:mvnw?|gradlew?)(?:\.cmd|\.bat)?\s[^\n;&|]*\b(?:test|verify)\b)/;
// Skills e subagentes de teste ou auditoria, pelo nome ou pela descrição curta.
const TAREFA = /audit|security-review|\btest(?:e|es|s|ing)?\b/i;

const ehComando = ({ name, input }) => (name === 'Bash' || name === 'PowerShell') && COMANDO.test(String(input?.command ?? ''));
const ehSkill = ({ name, input }) => name === 'Skill' && TAREFA.test(String(input?.skill ?? ''));
const ehSubagente = ({ name, input }) => (name === 'Agent' || name === 'Task')
  && TAREFA.test(`${input?.subagent_type ?? ''} ${input?.description ?? ''}`);

/**
 * Olha o turno atual (até a última mensagem digitada). Conta: comando de teste em execução ou recente (ou
 * qualquer um do turno, se há comando em segundo plano), skill de auditoria no turno e subagente de teste
 * ainda trabalhando.
 */
export function emTeste(arquivo, { segundoPlano = false, agora = Date.now() } = {}) {
  const respondidas = new Set();
  for (const evento of eventosDoFim(arquivo)) {
    if (evento.type === 'user' && evento.origin?.kind === 'human') break;
    const conteudo = Array.isArray(evento.message?.content) ? evento.message.content : [];
    for (const c of conteudo) {
      if (c?.type === 'tool_result') respondidas.add(c.tool_use_id);
      if (evento.type !== 'assistant' || c?.type !== 'tool_use') continue;
      const aberta = !respondidas.has(c.id);
      if (ehSkill(c) || (aberta && ehSubagente(c))) return true;
      if (ehComando(c) && (aberta || segundoPlano || agora - instante(evento.timestamp) < PERMANENCIA_MS)) return true;
    }
  }
  return false;
}
