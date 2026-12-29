/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const FRENCH_TELLERS: TellerTexts = {
  greeting: ['Je vois ce qui fut et ce qui sera. Que veux-tu savoir?', 'Que veux-tu savoir?'],
  help: { reading: 'Une voyance', hint: 'Un indice', clear: 'Un indice clair', way: 'Le chemin' },
  free: 'gratuit',
  show: 'montre {item}',
  more: 'Autre chose',
  leave: 'Rien',
  needed: ['Une chose dont tu as besoin t\'attend ici: {place}.', 'Il te le faut: {place}.'],
  useful: ['Une petite chose t\'attend ici: {place}.', 'Une petite chose: {place}.'],
  way: ['Suis la ligne que je trace pour toi. Elle mène ici: {place}.', 'Ma ligne mène ici: {place}.'],
  broke: ['Tu n\'as pas mon prix sur toi. Reviens avec.'],
  nothing: ['La boule reste sombre. Rien pour toi aujourd\'hui.'],
};

export { FRENCH_TELLERS };
