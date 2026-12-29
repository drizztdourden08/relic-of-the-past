/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const PORTUGUESE_TELLERS: TellerTexts = {
  greeting: ['Vejo o que foi e o que será. O que queres saber?', 'O que queres saber?'],
  help: { reading: 'Um presságio', hint: 'Uma pista', clear: 'Pista clara', way: 'O caminho' },
  free: 'grátis',
  show: 'mostra {item}',
  more: 'Outra coisa',
  leave: 'Nada',
  needed: ['Algo de que precisas espera aqui: {place}.', 'Precisas disto: {place}.'],
  useful: ['Uma coisa pequena espera aqui: {place}.', 'Uma coisa pequena: {place}.'],
  way: ['Segue a linha que traço para ti. Ela leva até aqui: {place}.', 'A minha linha leva aqui: {place}.'],
  broke: ['Não trazes o meu preço. Volta quando o tiveres.'],
  nothing: ['A bola está escura. Hoje não tenho nada para ti.'],
};

export { PORTUGUESE_TELLERS };
