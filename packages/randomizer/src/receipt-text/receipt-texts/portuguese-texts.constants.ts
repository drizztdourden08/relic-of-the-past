/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import { IBERIAN_AMOUNTS } from './iberian-amounts.constants';
import type { TranslatedTexts } from './receipt-texts.type';

const PORTUGUESE_TEXTS: TranslatedTexts = {
  labels: {
    counted: '{item}, {ordinal} de {total}',
    tier: '{item}, degrau {ordinal} de {total}',
    heartPiece: '{item}, {step} de 4 para um coração, {ordinal} de {total}',
    wholeHeart: '{item}, 4 de 4, um coração inteiro, {ordinal} de {total}',
    triforceGoal: '{item}, {ordinal} de {required}, {total} em jogo',
  },
  arrivals: {
    delivered: ['{item}. Entrega sem baú: {place}.', '{item}. Origem: {place}.', '{item}.'],
    fromServer: ['O servidor mandou para você: {item}!'],
    online: [
      '{player} achou isto para você em outro mundo: {item}.',
      '{player} mandou: {item}!',
      '{player}: {item}',
    ],
    junk: ['{item}. A sorte pode ser cruel.'],
    money: ['{item}. Um bom dinheiro para a carteira.'],
    trap: ['Era uma armadilha! {item}.'],
    progressive: ['{item}: melhor do que antes.'],
    sentItem: 'Enviado para {player}: {item}!',
    sentAlone: 'Enviado para {player}!',
    hidden: {
      online: [
        'Outro jogador achou isto para você no mundo dele: {item}.',
        'Outro jogador mandou: {item}!',
        'De outro jogador: {item}',
      ],
      sentItem: 'Enviado para outro jogador: {item}!',
      sentAlone: 'Enviado para outro jogador!',
    },
  },
  flavours: {
    'small-key': {
      first: ['{item}. Achada aqui: {place}. É a primeira.', '{item}. Achada aqui: {place}.', '{item}.'],
      plain: ['{item}. Achada aqui: {place}.', '{item}.'],
      last: ['{item}. Achada aqui: {place}. Nenhuma porta segue trancada.', '{item}. Achada aqui: {place}.', '{item}.'],
    },
    'dungeon-item': { plain: ['{item}. Guardaram isto para você aqui: {place}.', '{item}. {place}.', '{item}.'] },
    'heart-piece': {
      plain: ['{item}. Arrancado daqui: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. O pedaço que faltava estava aqui: {place}.', '{item}. {place}.', '{item}.'],
    },
    'heart-container': {
      plain: ['{item}! Mais um coração: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! O último coração que havia: {place}.', '{item}! {place}.', '{item}!'],
    },
    bottle: {
      plain: ['{item}, pronta para usar: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, pronta para usar: {place}. Agora você tem todas.', '{item}. {place}.', '{item}.'],
    },
    'filled-bottle': {
      plain: ['{item}, já cheia: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, já cheia: {place}. Agora você tem todas.', '{item}. {place}.', '{item}.'],
    },
    crystal: {
      plain: ['{item}! Ele se ergue aqui: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Ele se ergue aqui: {place}. Era o último.', '{item}! {place}.', '{item}!'],
    },
    pendant: {
      plain: ['{item}! Guardado em segurança aqui: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Guardado em segurança aqui: {place}. Os três, enfim.', '{item}! {place}.', '{item}!'],
    },
    triforce: { plain: ['{item}. Arrancado deste lugar: {place}.', '{item}. {place}.', '{item}.'] },
    progressive: {
      plain: ['{item}! Aqui escondiam algo bom de você: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Não há mais nada a melhorar: {place}.', '{item}! {place}.', '{item}!'],
    },
    quiver: { plain: ['{item}! Agora o arco vale a pena: {place}.', '{item}! {place}.', '{item}!'] },
    standard: { plain: ['{item}! Estava aqui esse tempo todo: {place}.', '{item}! {place}.', '{item}!'] },
    giver: { plain: ['{item}! {place} guardou isto esse tempo todo.', '{item}! De: {place}.', '{item}!'] },
  },
  capacity: {
    climb: {
      explosives: 'Cabe mais na sua [bolsa de bombas]. {from} > {to} bombas',
      projectiles: 'Cabe mais na sua [aljava]. {from} > {to} flechas',
      meter: 'Sua [magia] dura mais agora. {from} > {to}',
      wallet: 'Cabe mais na sua [carteira]. {from} > {to} rupias',
    },
    tiers: { one: '{count} degrau', other: '{count} degraus' },
    atCeiling: '{climb}. É o máximo.',
    belowCeiling: '{climb}. Máximo: {max}.',
    climbOnly: '{climb}.',
    meterLevels: ['nenhum', 'normal', 'metade', 'quarto'],
  },
  pond: {
    freeToss: ['Este lance é por minha conta. Lá vai!', 'Este lance é de graça.'],
    paidToss: ['A água pede {rupees} por este lance. Lá vai!', '{rupees} por este lance.'],
    consolation: [
      'Desta vez nada sobe. Pegue {rupees} de volta pelo esforço.',
      'Sem sorte desta vez. Pegue {rupees} de volta.',
      'Pegue {rupees} de volta.',
    ],
    awardMore: [
      'Vou realizar o seu desejo. A água ainda guarda mais para você.',
      'Vou realizar o seu desejo. A água guarda mais.',
      'Seu desejo foi atendido. A água guarda mais.',
    ],
    awardLast: [
      'Vou realizar o seu desejo. Era a última coisa que a água guardava.',
      'Vou realizar o seu desejo. A água está vazia agora.',
      'Seu desejo foi atendido. A água está vazia agora.',
    ],
    closed: ['A água não tem mais nada para você. Guarde suas rupias.', 'A água não tem mais nada a dar.'],
    wishAward: [
      'Você não precisa jogar nada. A água guardou os presentes para você.',
      'A água guardou os presentes para você.',
    ],
    wishClosed: ['A água deu a você tudo o que guardava. Não resta nada.', 'A água não tem mais nada a dar.'],
  },
  demand: {
    amounts: {
      ...IBERIAN_AMOUNTS,
      hearts: { one: '{count} coração', other: '{count} corações' },
    },
    bottles: {
      'red-potion': { one: 'uma garrafa com poção vermelha', other: '{count} garrafas com poção vermelha' },
      'green-potion': { one: 'uma garrafa com poção verde', other: '{count} garrafas com poção verde' },
      'blue-potion': { one: 'uma garrafa com poção azul', other: '{count} garrafas com poção azul' },
      fairy: { one: 'uma fada na garrafa', other: '{count} fadas em garrafas' },
      bee: { one: 'uma abelha na garrafa', other: '{count} abelhas em garrafas' },
    },
    pronoun: null,
    free: {
      ask: ['A água guarda um presente para você. Este é de graça.', 'Este presente é de graça.'],
      prompt: ['Quer aceitar?'],
      yes: 'Aceitar',
      award: ['Este presente é seu.'],
    },
    itemAsk: [
      'A água guarda um presente para você. Primeiro me mostre isto: {item}. Devolvo logo.',
      'A água guarda um presente para você. Primeiro me mostre isto: {item}.',
      'Me mostre isto: {item}. Depois eu devolvo.',
      'Me mostre isto: {item}.',
      '{item}.',
    ],
    itemPrompt: ['Mostrar isto: {item}?', 'Quer mostrar?'],
    itemRefuse: ['Falta isto: {item}. Volte quando tiver.', 'Volte com isto: {item}.', 'Primeiro isto: {item}.'],
    itemAward: [
      '{item}: está de volta com você, e com um presente.{closing}',
      '{item}: de volta para você, com um presente.{closing}',
      '{item}: de volta para você, com um presente.',
    ],
    goodsAsk: [
      'A água guarda um presente para você. Primeiro ela pede {want}. Faça a oferenda.',
      'A água guarda um presente para você. Ela pede {want}.',
      'A água pede {want}. Quer fazer a oferenda?',
      'A água pede {want}.',
      '{Want}.',
    ],
    amountPrompt: ['Jogar {want}?', 'Fazer a oferenda?'],
    bottlePrompt: ['Fazer a oferenda?'],
    goodsRefuse: ['Você precisa de {want}. Volte mais tarde.', 'Você precisa de {want}.', 'Primeiro, {want}.'],
    goodsAward: ['A água aceita a sua oferenda. Este presente é seu.', 'A água aceita a sua oferenda.'],
    closingMore: 'A água guarda mais.',
    closingLast: 'A água está vazia agora.',
    yes: 'Jogar',
    show: 'Mostrar',
    no: 'Agora não',
  },
  names: {
    restock: ['{place} (2)', '{place} (3)', '{place} (4)', '{place} (5)'],
    inDungeon: '{area} - {place}',
    upgrades: {
      explosives: 'Capacidade de bombas (+{tiers})',
      projectiles: 'Capacidade de flechas (+{tiers})',
      meter: 'Capacidade de magia (+{tiers})',
      wallet: 'Carteira (+{tiers})',
    },
  },
};

export { PORTUGUESE_TEXTS };
