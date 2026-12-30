/* @layer shared-game @kind data */
import { IBERIAN_AMOUNTS } from './iberian-amounts.constants';
import type { TranslatedTexts } from './receipt-texts.type';

const SPANISH_TEXTS: TranslatedTexts = {
  labels: {
    counted: '{item}, {ordinal} de {total}',
    tier: '{item}, escalón {ordinal} de {total}',
    heartPiece: '{item}, {step} de 4 para un corazón, {ordinal} de {total}',
    wholeHeart: '{item}, 4 de 4, un corazón entero, {ordinal} de {total}',
    triforceGoal: '{item}, {ordinal} de {required}, {total} en juego',
  },
  arrivals: {
    delivered: ['{item}. Entrega sin cofre: {place}.', '{item}. Procedencia: {place}.', '{item}.'],
    fromServer: ['El servidor te envía: {item}.'],
    online: [
      '{player} ha encontrado esto para ti en su mundo: {item}.',
      '{player} te envía: {item}.',
      '{player}: {item}',
    ],
    junk: ['{item}. La suerte puede ser cruel.'],
    money: ['{item}. Buen dinero para la cartera.'],
    trap: ['Era una trampa: {item}.'],
    progressive: ['{item}: mejor que antes.'],
    sentItem: 'Enviado a {player}: {item}.',
    sentAlone: 'Enviado a {player}.',
    hidden: {
      online: [
        'Otro jugador ha encontrado esto para ti en su mundo: {item}.',
        'Otro jugador te envía: {item}.',
        'De otro jugador: {item}',
      ],
      sentItem: 'Enviado a otro jugador: {item}.',
      sentAlone: 'Enviado a otro jugador.',
    },
  },
  flavours: {
    'small-key': {
      first: ['{item}. Hallada aquí: {place}. Es la primera.', '{item}. Hallada aquí: {place}.', '{item}.'],
      plain: ['{item}. Hallada aquí: {place}.', '{item}.'],
      last: ['{item}. Hallada aquí: {place}. Ya no quedan puertas cerradas.', '{item}. Hallada aquí: {place}.', '{item}.'],
    },
    'dungeon-item': { plain: ['{item}. Aquí te lo guardaban: {place}.', '{item}. {place}.', '{item}.'] },
    'heart-piece': {
      plain: ['{item}. Arrancada de aquí: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. La pieza que faltaba estaba aquí: {place}.', '{item}. {place}.', '{item}.'],
    },
    'heart-container': {
      plain: ['{item}. Un corazón más: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. El último corazón que quedaba: {place}.', '{item}. {place}.', '{item}.'],
    },
    bottle: {
      plain: ['{item}, lista para usar: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, lista para usar: {place}. Ya las tienes todas.', '{item}. {place}.', '{item}.'],
    },
    'filled-bottle': {
      plain: ['{item}, ya llena: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, ya llena: {place}. Con esta las tienes todas.', '{item}. {place}.', '{item}.'],
    },
    crystal: {
      plain: ['{item}. Aquí se alza por fin: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. Aquí se alza por fin: {place}. Era el último.', '{item}. {place}.', '{item}.'],
    },
    pendant: {
      plain: ['{item}. Estaba a salvo aquí: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. Estaba a salvo aquí: {place}. Por fin, los tres.', '{item}. {place}.', '{item}.'],
    },
    triforce: { plain: ['{item}. Arrancado de este lugar: {place}.', '{item}. {place}.', '{item}.'] },
    progressive: {
      plain: ['{item}. Aquí te ocultaban algo bueno: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. Ya no hay nada que mejorar: {place}.', '{item}. {place}.', '{item}.'],
    },
    quiver: { plain: ['{item}. Ahora el arco sirve de algo: {place}.', '{item}. {place}.', '{item}.'] },
    standard: { plain: ['{item}. Aquí estuvo todo este tiempo: {place}.', '{item}. {place}.', '{item}.'] },
    giver: { plain: ['{item}. {place} lo tuvo todo este tiempo.', '{item}. De: {place}.', '{item}.'] },
  },
  capacity: {
    climb: {
      explosives: 'En tu [bolsa de bombas] cabe más. {from} > {to} bombas',
      projectiles: 'En tu [carcaj] cabe más. {from} > {to} flechas',
      meter: 'Tu [magia] dura más ahora. {from} > {to}',
      wallet: 'En tu [cartera] cabe más. {from} > {to} rupias',
    },
    tiers: { one: '{count} escalón', other: '{count} escalones' },
    atCeiling: '{climb}. Es el máximo.',
    belowCeiling: '{climb}. Máximo: {max}.',
    climbOnly: '{climb}.',
    meterLevels: ['ninguno', 'normal', 'mitad', 'cuarto'],
  },
  pond: {
    freeToss: ['Este lanzamiento es gratis. Al agua va.', 'Este lanzamiento es gratis.'],
    paidToss: ['El agua pide {rupees} por este lanzamiento. Al agua van.', '{rupees} por este lanzamiento.'],
    consolation: [
      'Esta vez no sale nada. Toma {rupees} de vuelta por la molestia.',
      'Esta vez no hubo suerte. Toma {rupees} de vuelta.',
      'Toma {rupees} de vuelta.',
    ],
    awardMore: [
      'Voy a cumplir tu deseo. El agua aún guarda más para ti.',
      'Voy a cumplir tu deseo. El agua guarda más.',
      'Tu deseo se ha cumplido. El agua guarda más.',
    ],
    awardLast: [
      'Voy a cumplir tu deseo. Era lo último que guardaba el agua.',
      'Voy a cumplir tu deseo. El agua ya está vacía.',
      'Tu deseo se ha cumplido. El agua ya está vacía.',
    ],
    closed: ['El agua ya no tiene nada que darte. Guarda tus rupias.', 'El agua ya no tiene nada que dar.'],
    wishAward: [
      'No hace falta que lances nada. El agua ha guardado sus regalos para ti.',
      'El agua ha guardado sus regalos para ti.',
    ],
    wishClosed: ['El agua te ha dado todo lo que guardaba. No queda nada.', 'El agua ya no tiene nada que dar.'],
  },
  demand: {
    amounts: {
      ...IBERIAN_AMOUNTS,
      hearts: { one: '{count} corazón', other: '{count} corazones' },
    },
    bottles: {
      'red-potion': { one: 'una botella con poción roja', other: '{count} botellas con poción roja' },
      'green-potion': { one: 'una botella con poción verde', other: '{count} botellas con poción verde' },
      'blue-potion': { one: 'una botella con poción azul', other: '{count} botellas con poción azul' },
      fairy: { one: 'un hada en una botella', other: '{count} hadas en botellas' },
      bee: { one: 'una abeja en una botella', other: '{count} abejas en botellas' },
    },
    pronoun: null,
    free: {
      ask: ['El agua guarda un regalo para ti. Este es gratis.', 'Este regalo es gratis.'],
      prompt: ['Aceptar el regalo'],
      yes: 'Aceptar',
      award: ['Este regalo es tuyo.'],
    },
    itemAsk: [
      'El agua guarda un regalo para ti. Primero enséñame esto: {item}. Te lo devuelvo enseguida.',
      'El agua guarda un regalo para ti. Primero enséñame esto: {item}.',
      'Enséñame esto: {item}. Luego te lo devuelvo.',
      'Enséñame esto: {item}.',
      '{item}.',
    ],
    itemPrompt: ['Enseñar esto: {item}', 'Enseñar el objeto'],
    itemRefuse: ['Te falta esto: {item}. Vuelve cuando lo tengas.', 'Vuelve con esto: {item}.', 'Primero esto: {item}.'],
    itemAward: [
      '{item}: te lo devuelvo, y con un regalo.{closing}',
      '{item}: te lo devuelvo, con un regalo.{closing}',
      '{item}: te lo devuelvo, con un regalo.',
    ],
    goodsAsk: [
      'El agua guarda un regalo para ti. Primero pide {want}. Lanza tu ofrenda.',
      'El agua guarda un regalo para ti. Pide {want}.',
      'El agua pide {want}. Lanza tu ofrenda.',
      'El agua pide {want}.',
      '{Want}.',
    ],
    amountPrompt: ['Lanzar {want}', 'Hacer la ofrenda'],
    bottlePrompt: ['Hacer la ofrenda'],
    goodsRefuse: ['Necesitas {want}. Vuelve más tarde.', 'Necesitas {want}.', 'Primero, {want}.'],
    goodsAward: ['El agua acepta tu ofrenda. Este regalo es tuyo.', 'El agua acepta tu ofrenda.'],
    closingMore: 'El agua guarda más.',
    closingLast: 'El agua ya está vacía.',
    yes: 'Lanzar',
    show: 'Enseñar',
    no: 'Ahora no',
  },
  names: {
    restock: ['{place} (2)', '{place} (3)', '{place} (4)', '{place} (5)'],
    inDungeon: '{area} - {place}',
    upgrades: {
      explosives: 'Capacidad de bombas (+{tiers})',
      projectiles: 'Capacidad de flechas (+{tiers})',
      meter: 'Capacidad de magia (+{tiers})',
      wallet: 'Cartera (+{tiers})',
    },
  },
};

export { SPANISH_TEXTS };
