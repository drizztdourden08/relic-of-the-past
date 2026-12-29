/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const SWEDISH_TELLERS: TellerTexts = {
  greeting: ['Jag ser det som var och det som kommer. Vad vill du veta?', 'Vad vill du veta?'],
  help: { reading: 'En spådom', hint: 'En ledtråd', clear: 'Tydlig ledtråd', way: 'Vägen' },
  free: 'gratis',
  show: 'visa {item}',
  more: 'Något annat',
  leave: 'Inget',
  needed: ['Något du behöver väntar här: {place}.', 'Du behöver det här: {place}.'],
  useful: ['En liten sak väntar här: {place}.', 'En liten sak: {place}.'],
  way: ['Följ linjen som jag drar åt dig. Den leder hit: {place}.', 'Min linje leder hit: {place}.'],
  broke: ['Du har inte mitt pris med dig. Kom tillbaka när du har det.'],
  nothing: ['Kulan är mörk. I dag har jag inget åt dig.'],
};

export { SWEDISH_TELLERS };
