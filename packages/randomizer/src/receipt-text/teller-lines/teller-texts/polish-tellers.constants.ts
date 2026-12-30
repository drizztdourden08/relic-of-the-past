/* @layer shared-game @kind data */
import type { TellerTexts } from './teller-texts.type';

const POLISH_TELLERS: TellerTexts = {
  greeting: ['Widzę, co było i co będzie. Co chcesz wiedzieć?', 'Co chcesz wiedzieć?'],
  help: { reading: 'Wróżba', hint: 'Wskazówka', clear: 'Jasna wskazówka', way: 'Droga' },
  free: 'za darmo',
  show: 'pokaż: {item}',
  more: 'Coś innego',
  leave: 'Nic',
  needed: ['Coś, czego potrzebujesz, czeka tutaj: {place}.', 'Potrzebujesz tego: {place}.'],
  useful: ['Drobna rzecz czeka tutaj: {place}.', 'Drobna rzecz: {place}.'],
  way: ['Idź za linią, którą dla ciebie kreślę. Prowadzi tutaj: {place}.', 'Moja linia prowadzi tutaj: {place}.'],
  broke: ['Nie masz przy sobie mojej zapłaty. Wróć, gdy ją zdobędziesz.'],
  nothing: ['Kula jest ciemna. Dziś nic dla ciebie nie mam.'],
};

export { POLISH_TELLERS };
