/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const ENGLISH_TELLERS: TellerTexts = {
  greeting: ['I see what was and what will be. What do you ask of me?', 'What do you ask of me?'],
  help: { reading: 'A reading', hint: 'A hint', clear: 'A clear hint', way: 'The way' },
  free: 'free',
  show: 'show {item}',
  more: 'Something else',
  leave: 'Nothing',
  needed: ['Something you need waits in this place: {place}.', 'You need what lies here: {place}.'],
  useful: ['Something small waits in this place: {place}.', 'Something small: {place}.'],
  way: ['Follow the line I draw for you. It leads to this place: {place}.', 'My line leads here: {place}.'],
  broke: ['You do not carry my price. Come back when you do.'],
  nothing: ['The ball is dark. I have nothing for you today.'],
};

export { ENGLISH_TELLERS };
