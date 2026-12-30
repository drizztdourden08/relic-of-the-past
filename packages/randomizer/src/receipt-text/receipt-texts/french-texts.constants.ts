/* @layer shared-game @kind verbatim @source the randomizer's own receipt and pond messages, shown in the game's text box */
import type { TranslatedTexts } from './receipt-texts.type';

const FRENCH_TEXTS: TranslatedTexts = {
  labels: {
    counted: '{item}, {ordinal} sur {total}',
    tier: '{item}, palier {ordinal} sur {total}',
    heartPiece: '{item}, {step} sur 4 pour un cœur, {ordinal} sur {total}',
    wholeHeart: '{item}, 4 sur 4, un cœur entier, {ordinal} sur {total}',
    triforceGoal: '{item}, {ordinal} sur {required}, {total} en jeu',
  },
  arrivals: {
    delivered: ['{item}. Livraison sans coffre: {place}.', '{item}. Provenance: {place}.', '{item}.'],
    fromServer: ['Le serveur t\'envoie: {item}!'],
    online: [
      '{player} a déniché ceci pour toi dans son monde: {item}.',
      '{player} t\'envoie: {item}!',
      '{player}: {item}',
    ],
    junk: ['{item}. Le sort est parfois cruel.'],
    money: ['{item}. Une belle somme pour la bourse.'],
    trap: ['C\'était un piège! {item}.'],
    progressive: ['{item}: c\'est mieux qu\'avant.'],
    sentItem: 'Envoyé à {player}: {item}!',
    sentAlone: 'Envoyé à {player}!',
    hidden: {
      online: [
        'Un autre joueur a déniché ceci pour toi dans son monde: {item}.',
        'Un autre joueur t\'envoie: {item}!',
        'D\'un autre joueur: {item}',
      ],
      sentItem: 'Envoyé à un autre joueur: {item}!',
      sentAlone: 'Envoyé à un autre joueur!',
    },
  },
  flavours: {
    'small-key': {
      first: ['{item}. Trouvée ici: {place}. C\'est la première.', '{item}. Trouvée ici: {place}.', '{item}.'],
      plain: ['{item}. Trouvée ici: {place}.', '{item}.'],
      last: ['{item}. Trouvée ici: {place}. Plus aucune porte verrouillée.', '{item}. Trouvée ici: {place}.', '{item}.'],
    },
    'dungeon-item': { plain: ['{item}. On te gardait ceci ici: {place}.', '{item}. {place}.', '{item}.'] },
    'heart-piece': {
      plain: ['{item}. Déniché ici: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}. Le quart qui manquait: {place}.', '{item}. {place}.', '{item}.'],
    },
    'heart-container': {
      plain: ['{item}! Un cœur de plus: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Le tout dernier cœur: {place}.', '{item}! {place}.', '{item}!'],
    },
    bottle: {
      plain: ['{item}, prête à servir: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, prête à servir: {place}. La collection est complète.', '{item}. {place}.', '{item}.'],
    },
    'filled-bottle': {
      plain: ['{item}, déjà remplie: {place}.', '{item}. {place}.', '{item}.'],
      last: ['{item}, déjà remplie: {place}. La collection est complète.', '{item}. {place}.', '{item}.'],
    },
    crystal: {
      plain: ['{item}! Il s\'élève enfin: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Il s\'élève enfin: {place}. C\'était le dernier.', '{item}! {place}.', '{item}!'],
    },
    pendant: {
      plain: ['{item}! Gardé à l\'abri ici: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Gardé à l\'abri ici: {place}. Les trois, enfin.', '{item}! {place}.', '{item}!'],
    },
    triforce: { plain: ['{item}. Arraché à ce lieu: {place}.', '{item}. {place}.', '{item}.'] },
    progressive: {
      plain: ['{item}! On te faisait des cachotteries ici: {place}.', '{item}! {place}.', '{item}!'],
      last: ['{item}! Plus rien à améliorer: {place}.', '{item}! {place}.', '{item}!'],
    },
    quiver: { plain: ['{item}! L\'arc sert enfin à quelque chose: {place}.', '{item}! {place}.', '{item}!'] },
    standard: { plain: ['{item}! Caché ici depuis toujours: {place}.', '{item}! {place}.', '{item}!'] },
    giver: { plain: ['{item}! {place} l\'avait depuis toujours.', '{item}! De: {place}.', '{item}!'] },
  },
  capacity: {
    climb: {
      explosives: 'Ton [sac de bombes] contient plus. {from} > {to} bombes',
      projectiles: 'Ton [carquois] contient plus. {from} > {to} flèches',
      meter: 'Ta [magie] dure plus longtemps. {from} > {to}',
      wallet: 'Ta [bourse] contient plus. {from} > {to} rubis',
    },
    tiers: { one: '{count} palier', other: '{count} paliers' },
    atCeiling: '{climb}. C\'est le maximum.',
    belowCeiling: '{climb}. Maximum: {max}.',
    climbOnly: '{climb}.',
    meterLevels: ['aucun', 'normal', 'moitié', 'quart'],
  },
  pond: {
    freeToss: ['Ce lancer est offert. Et hop, dans l\'eau!', 'Ce lancer est gratuit.'],
    paidToss: ['L\'eau demande {rupees} pour ce lancer. Et hop!', '{rupees} pour ce lancer.'],
    consolation: [
      'Rien ne remonte cette fois. Reprends {rupees} pour ta peine.',
      'Pas de chance cette fois. Reprends {rupees}.',
      'Reprends {rupees}.',
    ],
    awardMore: [
      'Je vais exaucer ton vœu. L\'eau garde encore quelque chose pour toi.',
      'Je vais exaucer ton vœu. L\'eau en garde encore.',
      'Ton vœu est exaucé. L\'eau en garde encore.',
    ],
    awardLast: [
      'Je vais exaucer ton vœu. C\'était le dernier cadeau de l\'eau.',
      'Je vais exaucer ton vœu. L\'eau est vide maintenant.',
      'Ton vœu est exaucé. L\'eau est vide maintenant.',
    ],
    closed: ['L\'eau n\'a plus rien à te donner. Garde tes rubis.', 'L\'eau n\'a plus rien à donner.'],
    wishAward: ['Tu n\'as rien à jeter. L\'eau a gardé ses cadeaux pour toi.', 'L\'eau a gardé ses cadeaux pour toi.'],
    wishClosed: ['L\'eau t\'a donné tout ce qu\'elle gardait. Il ne reste rien.', 'L\'eau n\'a plus rien à donner.'],
  },
  demand: {
    amounts: {
      rupees: { other: '{count} rubis' },
      arrows: { one: '{count} flèche', other: '{count} flèches' },
      bombs: { one: '{count} bombe', other: '{count} bombes' },
      hearts: { one: '{count} cœur', other: '{count} cœurs' },
    },
    bottles: {
      'red-potion': { one: 'une potion rouge en flacon', other: '{count} potions rouges en flacon' },
      'green-potion': { one: 'une potion verte en flacon', other: '{count} potions vertes en flacon' },
      'blue-potion': { one: 'une potion bleue en flacon', other: '{count} potions bleues en flacon' },
      fairy: { one: 'une fée en flacon', other: '{count} fées en flacon' },
      bee: { one: 'une abeille en flacon', other: '{count} abeilles en flacon' },
    },
    pronoun: null,
    free: {
      ask: ['L\'eau garde un cadeau pour toi. Celui-ci est gratuit.', 'Ce cadeau est gratuit.'],
      prompt: ['Prendre le cadeau?'],
      yes: 'Le prendre',
      award: ['Ce cadeau est à toi.'],
    },
    itemAsk: [
      'L\'eau garde un cadeau pour toi. Montre d\'abord ceci: {item}. Je te le rends aussitôt.',
      'L\'eau garde un cadeau pour toi. Montre d\'abord ceci: {item}.',
      'Montre-moi ceci: {item}. Je te le rends ensuite.',
      'Montre-moi ceci: {item}.',
      '{item}.',
    ],
    itemPrompt: ['Montrer ceci: {item}?', 'Montrer l\'objet?'],
    itemRefuse: ['Tu n\'as pas ceci: {item}. Reviens quand tu l\'auras.', 'Il me faut ceci: {item}.', 'D\'abord: {item}.'],
    itemAward: [
      '{item}: je te le rends, avec un cadeau en prime.{closing}',
      '{item}: je te le rends, avec un cadeau.{closing}',
      '{item}: je te le rends, avec un cadeau.',
    ],
    goodsAsk: [
      'L\'eau garde un cadeau pour toi. Elle demande d\'abord {want}. Fais ton offrande.',
      'L\'eau garde un cadeau pour toi. Elle demande {want}.',
      'L\'eau demande {want}. Fais ton offrande.',
      'L\'eau demande {want}.',
      '{Want}.',
    ],
    amountPrompt: ['Jeter {want}?', 'Faire l\'offrande?'],
    bottlePrompt: ['Faire l\'offrande?'],
    goodsRefuse: ['Il te faut {want}. Reviens plus tard.', 'Il te faut {want}.', 'D\'abord, {want}.'],
    goodsAward: ['L\'eau accepte ton offrande. Ce cadeau est à toi.', 'L\'eau accepte ton offrande.'],
    closingMore: 'L\'eau en garde encore.',
    closingLast: 'L\'eau est vide maintenant.',
    yes: 'Jeter',
    show: 'Montrer',
    no: 'Pas maintenant',
  },
  names: {
    restock: ['{place} (2e)', '{place} (3e)', '{place} (4e)', '{place} (5e)'],
    inDungeon: '{area} - {place}',
    upgrades: {
      explosives: 'Capacité de bombes (+{tiers})',
      projectiles: 'Capacité de flèches (+{tiers})',
      meter: 'Capacité de magie (+{tiers})',
      wallet: 'Bourse (+{tiers})',
    },
  },
};

export { FRENCH_TEXTS };
