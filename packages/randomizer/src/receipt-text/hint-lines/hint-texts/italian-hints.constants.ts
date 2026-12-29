/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { HintTexts } from './hint-texts.type';

const ITALIAN_HINTS: HintTexts = {
  place: ['{place}. Contenuto: {item}.', '{place}: {item}.'],
  giver: ['{place} ha questo: {item}.', '{place}: {item}.'],
  pair: ['{dungeon}, i due forzieri a ovest: {first} e {second}.', '{dungeon}, a ovest: {first}, {second}.'],
  item: ['{item}. Nascondiglio: {place}.', '{item}: {place}.'],
  owned: '{item} per {player}',
  ownedAlone: 'un oggetto per {player}',
  far: ['{item}. Luogo nel mondo di {player}: {place}.', '{item}: {place}, mondo di {player}.'],
  farGiver: ['{place}, nel mondo di {player}, ha questo: {item}.', '{place}, mondo di {player}: {item}.'],
  farAlone: ['{item}. Nascondiglio: il mondo di {player}.'],
  hidden: {
    owned: '{item} per un altro giocatore',
    ownedAlone: 'un oggetto per un altro giocatore',
    far: ['{item}. Nascondiglio nel mondo di un altro giocatore: {place}.', '{item}: {place}, mondo di un altro giocatore.'],
    farAlone: ['{item}. Nascondiglio: il mondo di un altro giocatore.'],
  },
  sign: {
    on: ['Le lastre telepatiche a volte hanno un indizio per te.'],
    full: ['Ogni lastra telepatica ha un indizio per te.'],
  },
  fillers: [
    ['Oggi la pietra tace. Anche le pietre riposano.'],
    ['Taglia abbastanza erba e potrai aprire un negozio.'],
    ['Una gallina non dimentica mai un volto. Prosegui.'],
    ['Questo muro è più vecchio del castello, e sta meglio.'],
    ['Hai letto tutto? Un forziere era più veloce.'],
    ['Qui si allenava un eroe. I vasi non ce l\'hanno fatta.'],
    ['Siediti un momento. Il labirinto ti aspetta.'],
    ['Una mappa aiuta di più quando qualcuno la guarda.'],
    ['Antichi eroi scrissero qui il loro nome. La pioggia lo portò via.'],
    ['Se senti l\'acqua, presto avrai i piedi bagnati.'],
  ],
};

export { ITALIAN_HINTS };
