/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { TranslatedTexts } from './receipt-texts.type';

const POLISH_TEXTS: TranslatedTexts = {
  labels: {
    counted: '{item}, {ordinal} z {total}',
    tier: '{item}, stopień {ordinal} z {total}',
    heartPiece: '{item}, {step} z 4 do serca, {ordinal} z {total}',
    wholeHeart: '{item}, 4 z 4, całe serce, {ordinal} z {total}',
    triforceGoal: '{item}, {ordinal} z {required}, {total} w grze',
  },
  arrivals: {
    delivered: ['{item}. Dostawa bez skrzyni: {place}.', '{item}. Nadawca: {place}.', '{item}.'],
    fromServer: ['Serwer przysyła ci: {item}!'],
    online: [
      '{player} ma dla ciebie coś ze swojego świata: {item}.',
      '{player} przysyła: {item}!',
      '{player}: {item}',
    ],
    junk: ['{item}. Los bywa okrutny.'],
    money: ['{item}. Ładna suma do sakiewki.'],
    trap: ['To była pułapka! {item}.'],
    progressive: ['{item}: lepiej niż przedtem.'],
    sentItem: 'Przesyłka dla {player}: {item}!',
    sentAlone: 'Przesyłka dla {player}!',
    hidden: {
      online: [
        'Inny gracz ma dla ciebie coś ze swojego świata: {item}.',
        'Inny gracz przysyła: {item}!',
        'Od innego gracza: {item}',
      ],
      sentItem: 'Przesyłka dla innego gracza: {item}!',
      sentAlone: 'Przesyłka dla innego gracza!',
    },
  },
  flavours: {
    'small-key': {
      first: ['{item}. Znaleziono tutaj: {place}. To pierwszy.', '{item}. Znaleziono tutaj: {place}.', '{item}.'],
      plain: ['{item}. Znaleziono tutaj: {place}.', '{item}.'],
      last: ['{item}. Znaleziono tutaj: {place}. Żadne drzwi nie są już zamknięte.', '{item}. Znaleziono tutaj: {place}.', '{item}.'],
    },
    'dungeon-item': { plain: ['{item}. Czekało tu na ciebie: {place}.', '{item}. {place}.', '{item}.'] },
    'heart-piece': {
      plain: ['{item}. Wyłupano tutaj: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. Tu był brakujący kawałek: {place}.', '{item}. {place}.', '{item}.'],
    },
    'heart-container': {
      plain: ['{item}! Jedno serce więcej: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Ostatnie serce ze wszystkich: {place}.', '{item}! {place}.', '{item}!'],
    },
    bottle: {
      plain: ['{item}, gotowa do użycia: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, gotowa do użycia: {place}. Masz już wszystkie.', '{item}. {place}.', '{item}.'],
    },
    'filled-bottle': {
      plain: ['{item}, już pełna: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, już pełna: {place}. Masz teraz wszystkie.', '{item}. {place}.', '{item}.'],
    },
    crystal: {
      plain: ['{item}! Tu unosi się w górę: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Tu unosi się w górę: {place}. To był ostatni.', '{item}! {place}.', '{item}!'],
    },
    pendant: {
      plain: ['{item}! Był tu bezpieczny: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Był tu bezpieczny: {place}. Nareszcie wszystkie trzy.', '{item}! {place}.', '{item}!'],
    },
    triforce: { plain: ['{item}. Wydarty z tego miejsca: {place}.', '{item}. {place}.', '{item}.'] },
    progressive: {
      plain: ['{item}! Ktoś tu coś przed tobą ukrywał: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Lepiej już się nie da: {place}.', '{item}! {place}.', '{item}!'],
    },
    quiver: { plain: ['{item}! Teraz łuk wreszcie się przyda: {place}.', '{item}! {place}.', '{item}!'] },
    standard: { plain: ['{item}! Cały czas w ukryciu: {place}.', '{item}! {place}.', '{item}!'] },
    giver: { plain: ['{item}! Kto to miał cały czas? {place}!', '{item}! Od: {place}.', '{item}!'] },
  },
  capacity: {
    climb: {
      explosives: 'Twoja [torba na bomby] mieści więcej. Bomby: {from} > {to}',
      projectiles: 'Twój [kołczan] mieści więcej. Strzały: {from} > {to}',
      meter: 'Twoja [magia] starcza na dłużej. {from} > {to}',
      wallet: 'Twój [portfel] mieści więcej. Rupie: {from} > {to}',
    },
    tiers: { one: '{count} stopień', few: '{count} stopnie', other: '{count} stopni' },
    atCeiling: '{climb}. To już maksimum.',
    belowCeiling: '{climb}. Maksimum: {max}.',
    climbOnly: '{climb}.',
    meterLevels: ['brak', 'normalne', 'połowa', 'ćwierć'],
  },
  pond: {
    freeToss: ['Ten rzut jest za darmo. No to plusk!', 'Ten rzut jest za darmo.'],
    paidToss: ['Woda prosi o {rupees} za ten rzut. No to plusk!', 'Woda prosi o {rupees}.'],
    consolation: [
      'Tym razem nic nie wypłynęło. Oddaję ci {rupees} za fatygę.',
      'Tym razem bez szczęścia. Oddaję ci {rupees}.',
      'Oddaję ci {rupees}.',
    ],
    awardMore: [
      'Spełnię twoje życzenie. Woda kryje dla ciebie coś jeszcze.',
      'Spełnię twoje życzenie. Woda kryje coś jeszcze.',
      'Życzenie spełnione. Woda kryje coś jeszcze.',
    ],
    awardLast: [
      'Spełnię twoje życzenie. To był ostatni dar wody.',
      'Spełnię twoje życzenie. Woda jest już pusta.',
      'Życzenie spełnione. Woda jest już pusta.',
    ],
    closed: ['Woda nie ma już nic dla ciebie. Zachowaj swoje rupie.', 'Woda nie ma już nic do oddania.'],
    wishAward: ['Nie musisz nic wrzucać. Woda zachowała swoje dary dla ciebie.', 'Woda zachowała swoje dary dla ciebie.'],
    wishClosed: ['Woda oddała ci wszystko, co miała. Nic już nie zostało.', 'Woda nie ma już nic do oddania.'],
  },
  demand: {
    amounts: {
      rupees: { one: '{count} rupię', few: '{count} rupie', other: '{count} rupii' },
      arrows: { one: '{count} strzałę', few: '{count} strzały', other: '{count} strzał' },
      bombs: { one: '{count} bombę', few: '{count} bomby', other: '{count} bomb' },
      hearts: { one: '{count} serce', few: '{count} serca', other: '{count} serc' },
    },
    bottles: {
      'red-potion': { one: 'butelkę z czerwonym eliksirem', few: '{count} butelki z czerwonym eliksirem', other: '{count} butelek z czerwonym eliksirem' },
      'green-potion': { one: 'butelkę z zielonym eliksirem', few: '{count} butelki z zielonym eliksirem', other: '{count} butelek z zielonym eliksirem' },
      'blue-potion': { one: 'butelkę z niebieskim eliksirem', few: '{count} butelki z niebieskim eliksirem', other: '{count} butelek z niebieskim eliksirem' },
      fairy: { one: 'wróżkę w butelce', few: '{count} wróżki w butelkach', other: '{count} wróżek w butelkach' },
      bee: { one: 'pszczołę w butelce', few: '{count} pszczoły w butelkach', other: '{count} pszczół w butelkach' },
    },
    pronoun: null,
    free: {
      ask: ['Woda kryje dla ciebie dar. Jest za darmo.', 'Ten dar jest za darmo.'],
      prompt: ['Przyjmiesz go?'],
      yes: 'Przyjmuję',
      award: ['Ten dar jest twój.'],
    },
    itemAsk: [
      'Woda kryje dla ciebie dar. Najpierw pokaż mi to: {item}. Zaraz ci to oddam.',
      'Woda kryje dla ciebie dar. Najpierw pokaż mi to: {item}.',
      'Pokaż mi to: {item}. Potem ci to oddam.',
      'Pokaż mi to: {item}.',
      '{item}.',
    ],
    itemPrompt: ['Pokazać to: {item}?', 'Pokażesz to?'],
    itemRefuse: ['Jeszcze tego nie masz: {item}. Wróć z tym później.', 'Wróć z tym: {item}.', 'Najpierw to: {item}.'],
    itemAward: [
      '{item}: oddaję ci to, i dar na dodatek.{closing}',
      '{item}: oddaję ci to razem z darem.{closing}',
      '{item}: oddaję ci to razem z darem.',
    ],
    goodsAsk: [
      'Woda kryje dla ciebie dar. Najpierw prosi o {want}. Złóż ofiarę.',
      'Woda kryje dla ciebie dar. Prosi o {want}.',
      'Woda prosi o {want}. Złożysz ofiarę?',
      'Woda prosi o {want}.',
      'Przynieś {want}.',
    ],
    amountPrompt: ['Wrzucić {want}?', 'Złożysz ofiarę?'],
    bottlePrompt: ['Złożysz ofiarę?'],
    goodsRefuse: ['Musisz mieć {want}. Wróć później.', 'Musisz mieć {want}.', 'Najpierw przynieś {want}.'],
    goodsAward: ['Woda przyjmuje twoją ofiarę. Ten dar jest twój.', 'Woda przyjmuje twoją ofiarę.'],
    closingMore: 'Woda kryje coś jeszcze.',
    closingLast: 'Woda jest już pusta.',
    yes: 'Wrzuć',
    show: 'Pokaż',
    no: 'Nie teraz',
  },
  names: {
    restock: ['{place} (2.)', '{place} (3.)', '{place} (4.)', '{place} (5.)'],
    inDungeon: '{area} - {place}',
    upgrades: {
      explosives: 'Pojemność bomb (+{tiers})',
      projectiles: 'Pojemność strzał (+{tiers})',
      meter: 'Pojemność magii (+{tiers})',
      wallet: 'Portfel (+{tiers})',
    },
  },
};

export { POLISH_TEXTS };
