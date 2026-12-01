// Resumo do que uma sessão parada está pedindo, tirado da ferramenta ainda sem resposta na transcrição.
// Allowlist de campos: descrição curta, nome do arquivo ou texto da pergunta. Nunca o comando, o conteúdo
// de arquivos ou os demais argumentos.
import { curto, eventosDoFim } from './arquivos.mjs';

const MAX = 100;
const ARQUIVOS = { Edit: 'Editar', Write: 'Gravar', NotebookEdit: 'Editar', Read: 'Ler' };

export function resumoDoPedido({ name, input }) {
  if (name === 'AskUserQuestion') return curto(input?.questions?.[0]?.question, MAX) ?? 'Pergunta para você';
  if (Object.hasOwn(ARQUIVOS, name)) {
    const caminho = input?.file_path ?? input?.notebook_path;
    const arquivo = typeof caminho === 'string' ? curto(caminho.split(/[\\/]+/).pop(), MAX) : undefined;
    return arquivo ? `${ARQUIVOS[name]} ${arquivo}` : curto(name);
  }
  if (name === 'Bash' || name === 'PowerShell') return curto(input?.description, MAX) ?? 'Rodar comando';
  return curto(name);
}

/** A chamada mais antiga ainda sem resultado no último grupo; undefined se não houver. */
export function pedidoPendente(arquivo) {
  const respondidas = new Set();
  let pendente;
  // Do fim para o começo: o resultado aparece antes da chamada que ele responde.
  for (const evento of eventosDoFim(arquivo)) {
    const conteudo = Array.isArray(evento.message?.content) ? evento.message.content : [];
    // Mensagem digitada pelo usuário encerra o grupo: o que veio antes dela não está mais pendente.
    if (evento.type === 'user' && evento.origin?.kind === 'human') break;
    for (const c of conteudo.toReversed()) {
      if (c?.type === 'tool_result') respondidas.add(c.tool_use_id);
      if (evento.type !== 'assistant' || c?.type !== 'tool_use') continue;
      if (respondidas.has(c.id)) return pendente && resumoDoPedido(pendente);
      pendente = c;
    }
  }
  return pendente && resumoDoPedido(pendente);
}
