/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { TranslatedTexts } from './receipt-texts.type';

const SWEDISH_TEXTS: TranslatedTexts = {
  labels: {
    counted: '{item}, {ordinal} av {total}',
    tier: '{item}, steg {ordinal} av {total}',
    heartPiece: '{item}, {step} av 4 till ett hjärta, {ordinal} av {total}',
    wholeHeart: '{item}, 4 av 4, ett helt hjärta, {ordinal} av {total}',
    triforceGoal: '{item}, {ordinal} av {required}, {total} i spel',
  },
  arrivals: {
    delivered: ['{item}. Levererat utan kista: {place}.', '{item}. Avsändare: {place}.', '{item}.'],
    fromServer: ['Servern skickar dig: {item}!'],
    online: [
      '{player} hittade något åt dig i sin värld: {item}.',
      '{player} skickar dig: {item}!',
      '{player}: {item}',
    ],
    junk: ['{item}. Lotten kan vara grym.'],
    money: ['{item}. Bra pengar till pungen.'],
    trap: ['Det var en fälla! {item}.'],
    progressive: ['{item}: bättre än förut.'],
    sentItem: 'Skickat till {player}: {item}!',
    sentAlone: 'Skickat till {player}!',
    hidden: {
      online: [
        'En annan spelare hittade något åt dig i sin värld: {item}.',
        'En annan spelare skickar dig: {item}!',
        'Från en annan spelare: {item}',
      ],
      sentItem: 'Skickat till en annan spelare: {item}!',
      sentAlone: 'Skickat till en annan spelare!',
    },
  },
  flavours: {
    'small-key': {
      first: ['{item}. Hittad här: {place}. Det är den första.', '{item}. Hittad här: {place}.', '{item}.'],
      plain: ['{item}. Hittad här: {place}.', '{item}.'],
      last: ['{item}. Hittad här: {place}. Ingen dörr är låst längre.', '{item}. Hittad här: {place}.', '{item}.'],
    },
    'dungeon-item': { plain: ['{item}. Här låg något och väntade på dig: {place}.', '{item}. {place}.', '{item}.'] },
    'heart-piece': {
      plain: ['{item}. Lossbruten här: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. Här låg biten som fattades: {place}.', '{item}. {place}.', '{item}.'],
    },
    'heart-container': {
      plain: ['{item}! Ett hjärta till: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Det allra sista hjärtat: {place}.', '{item}! {place}.', '{item}!'],
    },
    bottle: {
      plain: ['{item}, redo att fyllas: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, redo att fyllas: {place}. Nu har du alla.', '{item}. {place}.', '{item}.'],
    },
    'filled-bottle': {
      plain: ['{item}, redan fylld: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, redan fylld: {place}. Nu har du alla.', '{item}. {place}.', '{item}.'],
    },
    crystal: {
      plain: ['{item}! Här stiger den upp: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Här stiger den upp: {place}. Det var den sista.', '{item}! {place}.', '{item}!'],
    },
    pendant: {
      plain: ['{item}! I säkert förvar här: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! I säkert förvar här: {place}. Äntligen alla tre.', '{item}! {place}.', '{item}!'],
    },
    triforce: { plain: ['{item}. Ryckt ur denna plats: {place}.', '{item}. {place}.', '{item}.'] },
    progressive: {
      plain: ['{item}! Här har någon undanhållit dig något: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Bättre än så här blir det inte: {place}.', '{item}! {place}.', '{item}!'],
    },
    quiver: { plain: ['{item}! Nu är bågen värd att bära: {place}.', '{item}! {place}.', '{item}!'] },
    standard: { plain: ['{item}! Gömt här hela tiden: {place}.', '{item}! {place}.', '{item}!'] },
    giver: { plain: ['{item}! {place} hade det hela tiden.', '{item}! Från: {place}.', '{item}!'] },
  },
  capacity: {
    climb: {
      explosives: 'Din [bombväska] rymmer mer nu. {from} > {to} bomber',
      projectiles: 'Ditt [koger] rymmer mer nu. {from} > {to} pilar',
      meter: 'Din [magi] räcker längre nu. {from} > {to}',
      wallet: 'Din [plånbok] rymmer mer nu. {from} > {to} rupier',
    },
    tiers: { other: '{count} steg' },
    atCeiling: '{climb}. Det är det högsta.',
    belowCeiling: '{climb}. Högst: {max}.',
    climbOnly: '{climb}.',
    meterLevels: ['ingen', 'normalt', 'hälften', 'fjärdedel'],
  },
  pond: {
    freeToss: ['Det här kastet bjuder jag på. I med det!', 'Det här kastet är gratis.'],
    paidToss: ['Vattnet begär {rupees} för det här kastet. I med det!', '{rupees} för det här kastet.'],
    consolation: [
      'Den här gången stiger inget upp. Ta tillbaka {rupees} för besväret.',
      'Ingen tur den här gången. Ta tillbaka {rupees}.',
      'Ta tillbaka {rupees}.',
    ],
    awardMore: [
      'Jag uppfyller din önskan. Vattnet gömmer mer åt dig.',
      'Jag uppfyller din önskan. Vattnet gömmer mer.',
      'Din önskan är uppfylld. Vattnet gömmer mer.',
    ],
    awardLast: [
      'Jag uppfyller din önskan. Det var vattnets sista gåva.',
      'Jag uppfyller din önskan. Nu är vattnet tomt.',
      'Din önskan är uppfylld. Nu är vattnet tomt.',
    ],
    closed: ['Vattnet har inget mer åt dig. Behåll dina rupier.', 'Vattnet har inget mer att ge.'],
    wishAward: ['Du behöver inte kasta i något. Vattnet har sparat sina gåvor åt dig.', 'Vattnet har sparat sina gåvor åt dig.'],
    wishClosed: ['Vattnet har gett dig allt det gömde. Det finns inget mer.', 'Vattnet har inget mer att ge.'],
  },
  demand: {
    amounts: {
      rupees: { one: '{count} rupie', other: '{count} rupier' },
      arrows: { one: '{count} pil', other: '{count} pilar' },
      bombs: { one: '{count} bomb', other: '{count} bomber' },
      hearts: { one: '{count} hjärta', other: '{count} hjärtan' },
    },
    bottles: {
      'red-potion': { one: 'en flaska med röd dryck', other: '{count} flaskor med röd dryck' },
      'green-potion': { one: 'en flaska med grön dryck', other: '{count} flaskor med grön dryck' },
      'blue-potion': { one: 'en flaska med blå dryck', other: '{count} flaskor med blå dryck' },
      fairy: { one: 'en fe i en flaska', other: '{count} feer i flaskor' },
      bee: { one: 'ett bi i en flaska', other: '{count} bin i flaskor' },
    },
    pronoun: null,
    free: {
      ask: ['Vattnet gömmer en gåva åt dig. Den är gratis.', 'Den här gåvan är gratis.'],
      prompt: ['Tar du emot den?'],
      yes: 'Ta emot den',
      award: ['Den här gåvan är din.'],
    },
    itemAsk: [
      'Vattnet gömmer en gåva åt dig. Visa mig först detta: {item}. Du får genast tillbaka det.',
      'Vattnet gömmer en gåva åt dig. Visa mig först detta: {item}.',
      'Visa mig detta: {item}. Du får tillbaka det sedan.',
      'Visa mig detta: {item}.',
      '{item}.',
    ],
    itemPrompt: ['Visa detta: {item}?', 'Vill du visa det?'],
    itemRefuse: ['Du saknar ännu detta: {item}. Kom tillbaka med det.', 'Kom tillbaka med detta: {item}.', 'Först detta: {item}.'],
    itemAward: [
      '{item}: här får du tillbaka det, och en gåva till.{closing}',
      '{item}: tillbaka till dig, med en gåva.{closing}',
      '{item}: tillbaka till dig, med en gåva.',
    ],
    goodsAsk: [
      'Vattnet gömmer en gåva åt dig. Först begär det {want}. Kasta i ditt offer.',
      'Vattnet gömmer en gåva åt dig. Det begär {want}.',
      'Vattnet begär {want}. Vill du offra?',
      'Vattnet begär {want}.',
      '{Want}.',
    ],
    amountPrompt: ['Kasta i {want}?', 'Vill du offra?'],
    bottlePrompt: ['Vill du offra?'],
    goodsRefuse: ['Du behöver {want}. Kom tillbaka senare.', 'Du behöver {want}.', 'Först {want}.'],
    goodsAward: ['Vattnet tar emot ditt offer. Den här gåvan är din.', 'Vattnet tar emot ditt offer.'],
    closingMore: 'Vattnet gömmer mer.',
    closingLast: 'Nu är vattnet tomt.',
    yes: 'Kasta i',
    show: 'Visa',
    no: 'Inte nu',
  },
  names: {
    restock: ['{place} (2:a)', '{place} (3:e)', '{place} (4:e)', '{place} (5:e)'],
    inDungeon: '{area} - {place}',
    upgrades: {
      explosives: 'Bombkapacitet (+{tiers})',
      projectiles: 'Pilkapacitet (+{tiers})',
      meter: 'Magikapacitet (+{tiers})',
      wallet: 'Plånbok (+{tiers})',
    },
  },
};

export { SWEDISH_TEXTS };
