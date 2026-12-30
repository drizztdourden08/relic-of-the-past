/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const ITALIAN_TELLERS: TellerTexts = {
  greeting: ['Vedo ciò che fu e ciò che sarà. Che cosa vuoi sapere?', 'Che cosa vuoi sapere?'],
  help: { reading: 'Una profezia', hint: 'Un indizio', clear: 'Indizio chiaro', way: 'La via' },
  free: 'gratis',
  show: 'mostra {item}',
  more: 'Altro',
  leave: 'Niente',
  needed: ['Qualcosa che ti serve ti aspetta qui: {place}.', 'Ti serve ciò che è qui: {place}.'],
  useful: ['Una piccola cosa ti aspetta qui: {place}.', 'Una piccola cosa: {place}.'],
  way: ['Segui la linea che traccio per te. Porta qui: {place}.', 'La mia linea porta qui: {place}.'],
  broke: ['Non hai con te il mio prezzo. Torna quando lo avrai.'],
  nothing: ['La sfera resta scura. Oggi non ho niente per te.'],
};

export { ITALIAN_TELLERS };
