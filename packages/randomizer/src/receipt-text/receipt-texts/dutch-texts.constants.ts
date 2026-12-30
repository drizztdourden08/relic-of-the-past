/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { TranslatedTexts } from './receipt-texts.type';

const DUTCH_TEXTS: TranslatedTexts = {
  labels: {
    counted: '{item}, {ordinal} van {total}',
    tier: '{item}, trede {ordinal} van {total}',
    heartPiece: '{item}, {step} van 4 voor een hart, {ordinal} van {total}',
    wholeHeart: '{item}, 4 van 4, een heel hart, {ordinal} van {total}',
    triforceGoal: '{item}, {ordinal} van {required}, {total} in het spel',
  },
  arrivals: {
    delivered: ['{item}. Bezorgd zonder kist: {place}.', '{item}. Afkomstig van: {place}.', '{item}.'],
    fromServer: ['De server stuurt je: {item}!'],
    online: [
      '{player} vond dit voor jou in een andere wereld: {item}.',
      '{player} stuurt je: {item}!',
      '{player}: {item}',
    ],
    junk: ['{item}. Het lot kan wreed zijn.'],
    money: ['{item}. Goed geld voor de beurs.'],
    trap: ['Het was een valstrik! {item}.'],
    progressive: ['{item}: beter dan eerst.'],
    sentItem: 'Verstuurd naar {player}: {item}!',
    sentAlone: 'Verstuurd naar {player}!',
    hidden: {
      online: [
        'Een andere speler vond iets voor jou in zijn eigen wereld: {item}.',
        'Een andere speler stuurt je: {item}!',
        'Van een andere speler: {item}',
      ],
      sentItem: 'Verstuurd naar een andere speler: {item}!',
      sentAlone: 'Verstuurd naar een andere speler!',
    },
  },
  flavours: {
    'small-key': {
      first: ['{item}. Hier gevonden: {place}. Dat is de eerste.', '{item}. Hier gevonden: {place}.', '{item}.'],
      plain: ['{item}. Hier gevonden: {place}.', '{item}.'],
      last: ['{item}. Hier gevonden: {place}. Geen deur zit nog op slot.', '{item}. Hier gevonden: {place}.', '{item}.'],
    },
    'dungeon-item': { plain: ['{item}. Hier voor je bewaard: {place}.', '{item}. {place}.', '{item}.'] },
    'heart-piece': {
      plain: ['{item}. Hier losgewrikt: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. Hier lag het ontbrekende stuk: {place}.', '{item}. {place}.', '{item}.'],
    },
    'heart-container': {
      plain: ['{item}! Weer een hart erbij: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Het allerlaatste hart: {place}.', '{item}! {place}.', '{item}!'],
    },
    bottle: {
      plain: ['{item}, klaar voor gebruik: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, klaar voor gebruik: {place}. Nu heb je ze allemaal.', '{item}. {place}.', '{item}.'],
    },
    'filled-bottle': {
      plain: ['{item}, al gevuld: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, al gevuld: {place}. Nu heb je ze allemaal.', '{item}. {place}.', '{item}.'],
    },
    crystal: {
      plain: ['{item}! Hier rijst het op: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Hier rijst het op: {place}. Dat was het laatste.', '{item}! {place}.', '{item}!'],
    },
    pendant: {
      plain: ['{item}! Hier veilig bewaard: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Hier veilig bewaard: {place}. Eindelijk alle drie.', '{item}! {place}.', '{item}!'],
    },
    triforce: { plain: ['{item}. Aan deze plek ontrukt: {place}.', '{item}. {place}.', '{item}.'] },
    progressive: {
      plain: ['{item}! Hier hielden ze iets voor je achter: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Beter dan dit wordt het niet: {place}.', '{item}! {place}.', '{item}!'],
    },
    quiver: { plain: ['{item}! Nu heb je echt iets aan de boog: {place}.', '{item}! {place}.', '{item}!'] },
    standard: { plain: ['{item}! Al die tijd hier verstopt: {place}.', '{item}! {place}.', '{item}!'] },
    giver: { plain: ['{item}! {place} had het al die tijd.', '{item}! Van: {place}.', '{item}!'] },
  },
  capacity: {
    climb: {
      explosives: 'Er past meer in je [bommentas]. {from} > {to} bommen',
      projectiles: 'Er past meer in je [pijlkoker]. {from} > {to} pijlen',
      meter: 'Je [magie] reikt nu verder. {from} > {to}',
      wallet: 'Er past meer in je [portemonnee]. {from} > {to} rupees',
    },
    tiers: { one: '{count} trede', other: '{count} treden' },
    atCeiling: '{climb}. Dat is het maximum.',
    belowCeiling: '{climb}. Maximum: {max}.',
    climbOnly: '{climb}.',
    meterLevels: ['geen', 'normaal', 'half', 'kwart'],
  },
  pond: {
    freeToss: ['Deze worp is van het huis. Hup, het water in!', 'Deze worp is gratis.'],
    paidToss: ['Het water vraagt {rupees} voor deze worp. Hup, erin!', '{rupees} voor deze worp.'],
    consolation: [
      'Deze keer komt er niets boven. Neem {rupees} terug voor de moeite.',
      'Geen geluk deze keer. Neem {rupees} terug.',
      'Neem {rupees} terug.',
    ],
    awardMore: [
      'Ik laat je wens uitkomen. Het water bewaart nog meer voor je.',
      'Ik laat je wens uitkomen. Het water bewaart nog meer.',
      'Je wens is vervuld. Het water bewaart nog meer.',
    ],
    awardLast: [
      'Ik laat je wens uitkomen. Dat was het laatste geschenk van het water.',
      'Ik laat je wens uitkomen. Het water is nu leeg.',
      'Je wens is vervuld. Het water is nu leeg.',
    ],
    closed: ['Het water heeft niets meer voor je. Hou je rupees maar.', 'Het water heeft niets meer te geven.'],
    wishAward: [
      'Je hoeft er niets in te gooien. Het water heeft zijn geschenken voor je bewaard.',
      'Het water heeft zijn geschenken voor je bewaard.',
    ],
    wishClosed: ['Het water heeft je alles gegeven. Er is niets meer.', 'Het water heeft niets meer te geven.'],
  },
  demand: {
    amounts: {
      rupees: { one: '{count} rupee', other: '{count} rupees' },
      arrows: { one: '{count} pijl', other: '{count} pijlen' },
      bombs: { one: '{count} bom', other: '{count} bommen' },
      hearts: { one: '{count} hart', other: '{count} harten' },
    },
    bottles: {
      'red-potion': { one: 'een rood drankje in een fles', other: '{count} rode drankjes in flessen' },
      'green-potion': { one: 'een groen drankje in een fles', other: '{count} groene drankjes in flessen' },
      'blue-potion': { one: 'een blauw drankje in een fles', other: '{count} blauwe drankjes in flessen' },
      fairy: { one: 'een fee in een fles', other: '{count} feeën in flessen' },
      bee: { one: 'een bij in een fles', other: '{count} bijen in flessen' },
    },
    pronoun: null,
    free: {
      ask: ['Het water bewaart een geschenk voor je. Dit is gratis.', 'Dit geschenk is gratis.'],
      prompt: ['Neem je het aan?'],
      yes: 'Ik neem het aan',
      award: ['Dit geschenk is voor jou.'],
    },
    itemAsk: [
      'Het water bewaart een geschenk voor je. Laat me eerst dit zien: {item}. Je krijgt het meteen terug.',
      'Het water bewaart een geschenk voor je. Laat me eerst dit zien: {item}.',
      'Laat me dit zien: {item}. Je krijgt het terug.',
      'Laat me dit zien: {item}.',
      '{item}.',
    ],
    itemPrompt: ['Dit laten zien: {item}?', 'Laat je het zien?'],
    itemRefuse: ['Je mist nog dit: {item}. Kom ermee terug.', 'Kom terug met dit: {item}.', 'Eerst dit: {item}.'],
    itemAward: [
      '{item}: dit krijg je terug, met een geschenk erbij.{closing}',
      '{item}: terug voor jou, met een geschenk.{closing}',
      '{item}: terug voor jou, met een geschenk.',
    ],
    goodsAsk: [
      'Het water bewaart een geschenk voor je. Het vraagt eerst {want}. Breng je offer.',
      'Het water bewaart een geschenk voor je. Het vraagt {want}.',
      'Het water vraagt {want}. Breng je het offer?',
      'Het water vraagt {want}.',
      '{Want}.',
    ],
    amountPrompt: ['{Want} erin gooien?', 'Breng je het offer?'],
    bottlePrompt: ['Breng je het offer?'],
    goodsRefuse: ['Je hebt {want} nodig. Kom later terug.', 'Je hebt {want} nodig.', 'Eerst {want}.'],
    goodsAward: ['Het water aanvaardt je offer. Dit geschenk is voor jou.', 'Het water aanvaardt je offer.'],
    closingMore: 'Het water bewaart nog meer.',
    closingLast: 'Het water is nu leeg.',
    yes: 'Erin gooien',
    show: 'Laten zien',
    no: 'Nu niet',
  },
  names: {
    restock: ['{place} (2e)', '{place} (3e)', '{place} (4e)', '{place} (5e)'],
    inDungeon: '{area} - {place}',
    upgrades: {
      explosives: 'Bomcapaciteit (+{tiers})',
      projectiles: 'Pijlcapaciteit (+{tiers})',
      meter: 'Magiecapaciteit (+{tiers})',
      wallet: 'Portemonnee (+{tiers})',
    },
  },
};

export { DUTCH_TEXTS };
