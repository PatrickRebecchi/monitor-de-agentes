// Cartão do plano no topo: barras de 5 horas e semana, com o tempo até reiniciar.
import { elemento, tempo } from '/comum.js';

const HORA = 3_600_000;

function faltam(ms) {
  const min = Math.max(0, Math.round(ms / 60_000));
  const h = Math.floor(min / 60);
  if (h >= 24) return `${Math.floor(h / 24)}d${h % 24}h`;
  return h ? `${h}h${String(min % 60).padStart(2, '0')}` : `${min} min`;
}

function linha(rotulo, janela, agora) {
  if (!janela) return undefined;
  // Passado o horário de reinício, o percentual guardado é do ciclo anterior.
  const vencida = janela.reinicia && janela.reinicia <= agora;
  const valor = Math.round(janela.percentual);
  const barra = elemento('progress', !vencida && valor >= 90 ? 'critico' : !vencida && valor >= 70 ? 'alto' : '');
  barra.max = 100;
  barra.value = vencida ? 0 : valor;
  barra.setAttribute('aria-label', `Uso ${rotulo}`);
  return elemento('span', 'plano-linha',
    elemento('span', 'plano-rotulo', rotulo), barra,
    elemento('strong', '', vencida ? '–' : `${valor}%`),
    elemento('span', 'plano-reinicio', vencida ? 'reiniciou' : janela.reinicia ? `↻ ${faltam(janela.reinicia - agora)}` : ''));
}

export function desenharPlano(alvo, limites, agora) {
  const antigo = limites?.capturadoEm && agora - limites.capturadoEm > HORA;
  alvo.classList.toggle('antigo', Boolean(antigo));
  alvo.title = limites
    ? `Percentual do plano, atualizado há ${tempo(agora - (limites.capturadoEm ?? agora))}. Clique para ver o uso detalhado.`
    : 'Percentual do plano ainda sem dados. Clique para ver o uso e como ativar.';
  alvo.replaceChildren(
    elemento('span', 'selo', 'C'),
    elemento('span', 'plano-corpo',
      elemento('span', 'plano-titulo', antigo ? `Claude · há ${tempo(agora - limites.capturadoEm)}` : 'Claude'),
      ...(limites
        ? [linha('5h', limites.cincoHoras, agora), linha('Sem.', limites.semana, agora)]
        : [elemento('span', 'plano-reinicio', 'sem dados do plano')])
        .filter(Boolean)));
}
