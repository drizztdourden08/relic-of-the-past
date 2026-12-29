/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const SPANISH_TELLERS: TellerTexts = {
  greeting: ['Veo lo que fue y lo que será. ¿Qué quieres saber?', '¿Qué quieres saber?'],
  help: { reading: 'Un presagio', hint: 'Una pista', clear: 'Pista clara', way: 'El camino' },
  free: 'gratis',
  show: 'muestra {item}',
  more: 'Otra cosa',
  leave: 'Nada',
  needed: ['Algo que necesitas te espera aquí: {place}.', 'Lo necesitas: {place}.'],
  useful: ['Una cosa pequeña te espera aquí: {place}.', 'Una cosa pequeña: {place}.'],
  way: ['Sigue la línea que trazo para ti. Lleva hasta aquí: {place}.', 'Mi línea lleva aquí: {place}.'],
  broke: ['No llevas mi precio. Vuelve cuando lo tengas.'],
  nothing: ['La bola está oscura. Hoy no tengo nada para ti.'],
};

export { SPANISH_TELLERS };
