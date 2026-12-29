/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const GERMAN_TELLERS: TellerTexts = {
  greeting: ['Ich sehe, was war und was sein wird. Was willst du wissen?', 'Was willst du wissen?'],
  help: { reading: 'Weissagung', hint: 'Hinweis', clear: 'Klarer Hinweis', way: 'Der Weg' },
  free: 'gratis',
  show: '{item} zeigen',
  more: 'Etwas anderes',
  leave: 'Nichts',
  needed: ['Etwas, das du brauchst, wartet an diesem Ort: {place}.', 'Das brauchst du: {place}.'],
  useful: ['Eine Kleinigkeit wartet an diesem Ort: {place}.', 'Eine Kleinigkeit: {place}.'],
  way: ['Folge der Linie, die ich dir ziehe. Sie führt zu diesem Ort: {place}.', 'Meine Linie führt hierher: {place}.'],
  broke: ['Du hast nicht, was ich verlange. Komm damit wieder.'],
  nothing: ['Die Kugel bleibt dunkel. Heute habe ich nichts für dich.'],
};

export { GERMAN_TELLERS };
