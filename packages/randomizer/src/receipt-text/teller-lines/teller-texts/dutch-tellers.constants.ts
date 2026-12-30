/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const DUTCH_TELLERS: TellerTexts = {
  greeting: ['Ik zie wat was en wat komt. Wat wil je weten?', 'Wat wil je weten?'],
  help: { reading: 'Voorspelling', hint: 'Een hint', clear: 'Duidelijke hint', way: 'De weg' },
  free: 'gratis',
  show: 'toon {item}',
  more: 'Iets anders',
  leave: 'Niets',
  needed: ['Iets wat je nodig hebt, wacht hier: {place}.', 'Dit heb je nodig: {place}.'],
  useful: ['Iets kleins wacht hier: {place}.', 'Iets kleins: {place}.'],
  way: ['Volg de lijn die ik voor je trek. Hij leidt hierheen: {place}.', 'Mijn lijn leidt hierheen: {place}.'],
  broke: ['Je hebt mijn prijs niet bij je. Kom ermee terug.'],
  nothing: ['De bol blijft donker. Vandaag heb ik niets voor je.'],
};

export { DUTCH_TELLERS };
