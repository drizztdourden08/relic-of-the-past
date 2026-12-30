/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { TranslatedTexts } from './receipt-texts.type';

const ITALIAN_TEXTS: TranslatedTexts = {
  labels: {
    counted: '{item}, {ordinal} di {total}',
    tier: '{item}, gradino {ordinal} di {total}',
    heartPiece: '{item}, {step} di 4 per un cuore, {ordinal} di {total}',
    wholeHeart: '{item}, 4 di 4, un cuore intero, {ordinal} di {total}',
    triforceGoal: '{item}, {ordinal} di {required}, {total} in gioco',
  },
  arrivals: {
    delivered: ['{item}. Consegna senza forziere: {place}.', '{item}. Provenienza: {place}.', '{item}.'],
    fromServer: ['Il server ti manda: {item}!'],
    online: [
      '{player} ha scovato questo per te nel suo mondo: {item}.',
      '{player} ti manda: {item}!',
      '{player}: {item}',
    ],
    junk: ['{item}. La sorte sa essere crudele.'],
    money: ['{item}. Una bella somma per la borsa.'],
    trap: ['Era una trappola! {item}.'],
    progressive: ['{item}: meglio di prima.'],
    sentItem: 'Inviato a {player}: {item}!',
    sentAlone: 'Inviato a {player}!',
    hidden: {
      online: [
        'Un altro giocatore ha scovato questo per te nel suo mondo: {item}.',
        'Un altro giocatore ti manda: {item}!',
        'Da un altro giocatore: {item}',
      ],
      sentItem: 'Inviato a un altro giocatore: {item}!',
      sentAlone: 'Inviato a un altro giocatore!',
    },
  },
  flavours: {
    'small-key': {
      first: ['{item}. Trovata qui: {place}. È la prima.', '{item}. Trovata qui: {place}.', '{item}.'],
      plain: ['{item}. Trovata qui: {place}.', '{item}.'],
      last: ['{item}. Trovata qui: {place}. Nessuna porta resta chiusa.', '{item}. Trovata qui: {place}.', '{item}.'],
    },
    'dungeon-item': { plain: ['{item}. Qui qualcosa ti aspettava: {place}.', '{item}. {place}.', '{item}.'] },
    'heart-piece': {
      plain: ['{item}. Staccato da qui: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. Il pezzo che mancava era qui: {place}.', '{item}. {place}.', '{item}.'],
    },
    'heart-container': {
      plain: ['{item}! Un cuore in più: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! L\'ultimo cuore che c\'era: {place}.', '{item}! {place}.', '{item}!'],
    },
    bottle: {
      plain: ['{item}, pronta all\'uso: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, pronta all\'uso: {place}. Ora le hai tutte.', '{item}. {place}.', '{item}.'],
    },
    'filled-bottle': {
      plain: ['{item}, già piena: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, già piena: {place}. Ora le hai tutte.', '{item}. {place}.', '{item}.'],
    },
    crystal: {
      plain: ['{item}! Qui si leva in alto: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Qui si leva in alto: {place}. Era l\'ultimo.', '{item}! {place}.', '{item}!'],
    },
    pendant: {
      plain: ['{item}! Custodito al sicuro qui: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Custodito al sicuro qui: {place}. Tutti e tre, finalmente.', '{item}! {place}.', '{item}!'],
    },
    triforce: { plain: ['{item}. Strappato a questo luogo: {place}.', '{item}. {place}.', '{item}.'] },
    progressive: {
      plain: ['{item}! Qui ti nascondevano qualcosa: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Niente più da migliorare: {place}.', '{item}! {place}.', '{item}!'],
    },
    quiver: { plain: ['{item}! Ora l\'arco serve a qualcosa: {place}.', '{item}! {place}.', '{item}!'] },
    standard: { plain: ['{item}! Era qui fin dall\'inizio: {place}.', '{item}! {place}.', '{item}!'] },
    giver: { plain: ['{item}! {place} ce l\'aveva fin dall\'inizio.', '{item}! Da: {place}.', '{item}!'] },
  },
  capacity: {
    climb: {
      explosives: 'La tua [borsa bombe] contiene di più. {from} > {to} bombe',
      projectiles: 'La tua [faretra] contiene di più. {from} > {to} frecce',
      meter: 'La tua [magia] dura di più. {from} > {to}',
      wallet: 'Il tuo [portafoglio] contiene di più. {from} > {to} rupie',
    },
    tiers: { one: '{count} gradino', other: '{count} gradini' },
    atCeiling: '{climb}. È il massimo.',
    belowCeiling: '{climb}. Massimo: {max}.',
    climbOnly: '{climb}.',
    meterLevels: ['nessuno', 'normale', 'metà', 'quarto'],
  },
  pond: {
    freeToss: ['Questo lancio è offerto. Giù nell\'acqua!', 'Questo lancio è gratis.'],
    paidToss: ['L\'acqua chiede {rupees} per questo lancio. Giù!', '{rupees} per questo lancio.'],
    consolation: [
      'Stavolta non riaffiora nulla. Riprendi {rupees} per il disturbo.',
      'Stavolta niente fortuna. Riprendi {rupees}.',
      'Riprendi {rupees}.',
    ],
    awardMore: [
      'Esaudirò il tuo desiderio. L\'acqua serba ancora altro per te.',
      'Esaudirò il tuo desiderio. L\'acqua serba ancora altro.',
      'Desiderio esaudito. L\'acqua serba ancora altro.',
    ],
    awardLast: [
      'Esaudirò il tuo desiderio. Era l\'ultimo dono dell\'acqua.',
      'Esaudirò il tuo desiderio. Ora l\'acqua è vuota.',
      'Desiderio esaudito. Ora l\'acqua è vuota.',
    ],
    closed: ['L\'acqua non ha più nulla per te. Tieni le tue rupie.', 'L\'acqua non ha più nulla da dare.'],
    wishAward: ['Non devi gettare nulla. L\'acqua ha serbato i suoi doni per te.', 'L\'acqua ha serbato i suoi doni per te.'],
    wishClosed: ['L\'acqua ti ha dato tutto ciò che serbava. Non resta nulla.', 'L\'acqua non ha più nulla da dare.'],
  },
  demand: {
    amounts: {
      rupees: { one: '{count} rupia', other: '{count} rupie' },
      arrows: { one: '{count} freccia', other: '{count} frecce' },
      bombs: { one: '{count} bomba', other: '{count} bombe' },
      hearts: { one: '{count} cuore', other: '{count} cuori' },
    },
    bottles: {
      'red-potion': { one: 'una pozione rossa in bottiglia', other: '{count} pozioni rosse in bottiglia' },
      'green-potion': { one: 'una pozione verde in bottiglia', other: '{count} pozioni verdi in bottiglia' },
      'blue-potion': { one: 'una pozione blu in bottiglia', other: '{count} pozioni blu in bottiglia' },
      fairy: { one: 'una fata in bottiglia', other: '{count} fate in bottiglia' },
      bee: { one: 'un\'ape in bottiglia', other: '{count} api in bottiglia' },
    },
    pronoun: null,
    free: {
      ask: ['L\'acqua serba un dono per te. Questo è gratis.', 'Questo dono è gratis.'],
      prompt: ['Lo accetti?'],
      yes: 'Lo accetto',
      award: ['Questo dono è tuo.'],
    },
    itemAsk: [
      'L\'acqua serba un dono per te. Prima mostrami questo: {item}. Te lo rendo subito.',
      'L\'acqua serba un dono per te. Prima mostrami questo: {item}.',
      'Mostrami questo: {item}. Poi te lo rendo.',
      'Mostrami questo: {item}.',
      '{item}.',
    ],
    itemPrompt: ['Mostrare questo: {item}?', 'Mostrare l\'oggetto?'],
    itemRefuse: ['Ti manca questo: {item}. Torna quando lo avrai.', 'Torna con questo: {item}.', 'Prima questo: {item}.'],
    itemAward: [
      '{item}: te lo rendo, e con un dono in più.{closing}',
      '{item}: te lo rendo, con un dono.{closing}',
      '{item}: te lo rendo, con un dono.',
    ],
    goodsAsk: [
      'L\'acqua serba un dono per te. Prima chiede {want}. Getta la tua offerta.',
      'L\'acqua serba un dono per te. Chiede {want}.',
      'L\'acqua chiede {want}. Fai l\'offerta?',
      'L\'acqua chiede {want}.',
      '{Want}.',
    ],
    amountPrompt: ['Gettare {want}?', 'Fai l\'offerta?'],
    bottlePrompt: ['Fai l\'offerta?'],
    goodsRefuse: ['Devi avere {want}. Torna più tardi.', 'Devi avere {want}.', 'Prima {want}.'],
    goodsAward: ['L\'acqua accetta la tua offerta. Questo dono è tuo.', 'L\'acqua accetta la tua offerta.'],
    closingMore: 'L\'acqua serba ancora altro.',
    closingLast: 'Ora l\'acqua è vuota.',
    yes: 'Getta',
    show: 'Mostra',
    no: 'Non ora',
  },
  names: {
    restock: ['{place} (2)', '{place} (3)', '{place} (4)', '{place} (5)'],
    inDungeon: '{area} - {place}',
    upgrades: {
      explosives: 'Capacità bombe (+{tiers})',
      projectiles: 'Capacità frecce (+{tiers})',
      meter: 'Capacità magia (+{tiers})',
      wallet: 'Portafoglio (+{tiers})',
    },
  },
};

export { ITALIAN_TEXTS };
