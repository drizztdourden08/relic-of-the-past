/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { TranslatedTexts } from './receipt-texts.type';

const GERMAN_TEXTS: TranslatedTexts = {
  labels: {
    counted: '{item}, {ordinal} von {total}',
    tier: '{item}, Stufe {ordinal} von {total}',
    heartPiece: '{item}, {step} von 4 zum ganzen Herz, {ordinal} von {total}',
    wholeHeart: '{item}, 4 von 4, ein ganzes Herz, {ordinal} von {total}',
    triforceGoal: '{item}, {ordinal} von {required}, {total} im Spiel',
  },
  arrivals: {
    delivered: ['{item}. Ganz ohne Truhe geliefert: {place}.', '{item}. Absender: {place}.', '{item}.'],
    fromServer: ['Der Server schickt dir: {item}!'],
    online: [
      '{player} hat in der eigenen Welt etwas für dich gefunden: {item}.',
      '{player} schickt dir: {item}!',
      '{player}: {item}',
    ],
    junk: ['{item}. Das Los kann grausam sein.'],
    money: ['{item}. Gutes Geld für den Beutel.'],
    trap: ['Eine Falle! {item}.'],
    progressive: ['{item}: besser als zuvor.'],
    sentItem: 'An {player} geschickt: {item}!',
    sentAlone: 'An {player} geschickt!',
    hidden: {
      online: [
        'Ein anderer Spieler hat in seiner Welt etwas für dich gefunden: {item}.',
        'Ein anderer Spieler schickt dir: {item}!',
        'Von einem anderen Spieler: {item}',
      ],
      sentItem: 'An einen anderen Spieler geschickt: {item}!',
      sentAlone: 'An einen anderen Spieler geschickt!',
    },
  },
  flavours: {
    'small-key': {
      first: ['{item}. Fundort: {place}. Das ist der erste.', '{item}. Fundort: {place}.', '{item}.'],
      plain: ['{item}. Fundort: {place}.', '{item}.'],
      last: ['{item}. Fundort: {place}. Keine Tür bleibt mehr verschlossen.', '{item}. Fundort: {place}.', '{item}.'],
    },
    'dungeon-item': { plain: ['{item}. Hier für dich aufbewahrt: {place}.', '{item}. {place}.', '{item}.'] },
    'heart-piece': {
      plain: ['{item}. Hier herausgelöst: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. Hier lag das fehlende Stück: {place}.', '{item}. {place}.', '{item}.'],
    },
    'heart-container': {
      plain: ['{item}! Ein Herz mehr: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Das allerletzte Herz: {place}.', '{item}! {place}.', '{item}!'],
    },
    bottle: {
      plain: ['{item}, einsatzbereit: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, einsatzbereit: {place}. Damit hast du alle.', '{item}. {place}.', '{item}.'],
    },
    'filled-bottle': {
      plain: ['{item}, schon gefüllt: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, schon gefüllt: {place}. Damit hast du alle.', '{item}. {place}.', '{item}.'],
    },
    crystal: {
      plain: ['{item}! Hier steigt er empor: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Hier steigt er empor: {place}. Das war der letzte.', '{item}! {place}.', '{item}!'],
    },
    pendant: {
      plain: ['{item}! Hier sicher verwahrt: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Hier sicher verwahrt: {place}. Endlich alle drei.', '{item}! {place}.', '{item}!'],
    },
    triforce: { plain: ['{item}. Diesem Ort entrissen: {place}.', '{item}. {place}.', '{item}.'] },
    progressive: {
      plain: ['{item}! Hier hat man dir etwas verschwiegen: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Besser geht es nicht mehr: {place}.', '{item}! {place}.', '{item}!'],
    },
    quiver: { plain: ['{item}! Jetzt lohnt sich der Bogen: {place}.', '{item}! {place}.', '{item}!'] },
    standard: { plain: ['{item}! Die ganze Zeit hier versteckt: {place}.', '{item}! {place}.', '{item}!'] },
    giver: { plain: ['{item}! {place} hatte das die ganze Zeit.', '{item}! Von: {place}.', '{item}!'] },
  },
  capacity: {
    climb: {
      explosives: 'Deine [Bombentasche] fasst jetzt mehr. {from} > {to} Bomben',
      projectiles: 'Dein [Köcher] fasst jetzt mehr. {from} > {to} Pfeile',
      meter: 'Deine [Magieleiste] reicht jetzt weiter. {from} > {to}',
      wallet: 'Deine [Geldbörse] fasst jetzt mehr. {from} > {to} Rubine',
    },
    tiers: { one: '{count} Stufe', other: '{count} Stufen' },
    atCeiling: '{climb}. Mehr geht nicht.',
    belowCeiling: '{climb}. Höchstwert: {max}.',
    climbOnly: '{climb}.',
    meterLevels: ['keine', 'normal', 'halb', 'viertel'],
  },
  pond: {
    freeToss: ['Dieser Wurf geht aufs Haus. Und hinein damit!', 'Dieser Wurf ist umsonst.'],
    paidToss: ['Das Wasser verlangt {rupees} für diesen Wurf. Und hinein!', '{rupees} für diesen Wurf.'],
    consolation: [
      'Diesmal steigt nichts empor. Nimm {rupees} für deine Mühe zurück.',
      'Diesmal kein Glück. Nimm {rupees} zurück.',
      'Nimm {rupees} zurück.',
    ],
    awardMore: [
      'Ich erfülle dir deinen Wunsch. Das Wasser birgt noch mehr für dich.',
      'Ich erfülle dir deinen Wunsch. Das Wasser birgt noch mehr.',
      'Dein Wunsch ist erfüllt. Das Wasser birgt noch mehr.',
    ],
    awardLast: [
      'Ich erfülle dir deinen Wunsch. Das war die letzte Gabe des Wassers.',
      'Ich erfülle dir deinen Wunsch. Das Wasser ist nun leer.',
      'Dein Wunsch ist erfüllt. Das Wasser ist nun leer.',
    ],
    closed: ['Das Wasser hat nichts mehr für dich. Behalte deine Rubine.', 'Das Wasser hat nichts mehr zu geben.'],
    wishAward: [
      'Du musst nichts hineinwerfen. Das Wasser hat seine Gaben für dich bewahrt.',
      'Das Wasser hat seine Gaben für dich bewahrt.',
    ],
    wishClosed: ['Das Wasser hat dir alles gegeben. Mehr ist nicht da.', 'Das Wasser hat nichts mehr zu geben.'],
  },
  demand: {
    amounts: {
      rupees: { one: '{count} Rubin', other: '{count} Rubine' },
      arrows: { one: '{count} Pfeil', other: '{count} Pfeile' },
      bombs: { one: '{count} Bombe', other: '{count} Bomben' },
      hearts: { one: '{count} Herz', other: '{count} Herzen' },
    },
    bottles: {
      'red-potion': { one: 'eine Flasche mit rotem Trank', other: '{count} Flaschen mit rotem Trank' },
      'green-potion': { one: 'eine Flasche mit grünem Trank', other: '{count} Flaschen mit grünem Trank' },
      'blue-potion': { one: 'eine Flasche mit blauem Trank', other: '{count} Flaschen mit blauem Trank' },
      fairy: { one: 'eine Fee in der Flasche', other: '{count} Feen in Flaschen' },
      bee: { one: 'eine Biene in der Flasche', other: '{count} Bienen in Flaschen' },
    },
    pronoun: null,
    free: {
      ask: ['Das Wasser birgt eine Gabe für dich. Diese ist umsonst.', 'Diese Gabe ist umsonst.'],
      prompt: ['Nimmst du sie an?'],
      yes: 'Annehmen',
      award: ['Diese Gabe gehört dir.'],
    },
    itemAsk: [
      'Das Wasser birgt eine Gabe für dich. Zeig mir zuerst dies: {item}. Du bekommst es gleich zurück.',
      'Das Wasser birgt eine Gabe für dich. Zeig mir zuerst dies: {item}.',
      'Zeig mir dies: {item}. Du bekommst es zurück.',
      'Zeig mir dies: {item}.',
      '{item}.',
    ],
    itemPrompt: ['Dies zeigen: {item}?', 'Willst du es zeigen?'],
    itemRefuse: ['Dir fehlt noch dies: {item}. Komm damit wieder.', 'Komm hiermit wieder: {item}.', 'Zuerst: {item}.'],
    itemAward: [
      '{item}: Das bekommst du zurück, und eine Gabe dazu.{closing}',
      '{item}: zurück an dich, mit einer Gabe.{closing}',
      '{item}: zurück an dich, mit einer Gabe.',
    ],
    goodsAsk: [
      'Das Wasser birgt eine Gabe für dich. Es verlangt zuerst {want}. Wirf dein Opfer hinein.',
      'Das Wasser birgt eine Gabe für dich. Es verlangt {want}.',
      'Das Wasser verlangt {want}. Bringst du das Opfer?',
      'Das Wasser verlangt {want}.',
      '{Want}.',
    ],
    amountPrompt: ['{want} hineinwerfen?', 'Bringst du das Opfer?'],
    bottlePrompt: ['Bringst du das Opfer?'],
    goodsRefuse: ['Du brauchst {want}. Komm später wieder.', 'Du brauchst {want}.', 'Zuerst {want}.'],
    goodsAward: ['Das Wasser nimmt dein Opfer an. Diese Gabe gehört dir.', 'Das Wasser nimmt dein Opfer an.'],
    closingMore: 'Das Wasser birgt noch mehr.',
    closingLast: 'Das Wasser ist nun leer.',
    yes: 'Hineinwerfen',
    show: 'Zeigen',
    no: 'Jetzt nicht',
  },
  names: {
    restock: ['{place} (2.)', '{place} (3.)', '{place} (4.)', '{place} (5.)'],
    inDungeon: '{area} - {place}',
    upgrades: {
      explosives: 'Bombenkapazität (+{tiers})',
      projectiles: 'Pfeilkapazität (+{tiers})',
      meter: 'Magiekapazität (+{tiers})',
      wallet: 'Geldbörse (+{tiers})',
    },
  },
};

export { GERMAN_TEXTS };
