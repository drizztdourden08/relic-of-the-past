/* @layer shared-game @kind data */
import type { ReceiptTexts } from './receipt-texts.type';

const ENGLISH_TEXTS: ReceiptTexts = {
  labels: {
    counted: '{item} ({ordinal} of {total})',
    tier: '{item} tier {ordinal} of {total}',
    heartPiece: '{item} ({step} of 4 to a heart, {ordinal} of {total})',
    wholeHeart: '{item} (4 of 4, a whole heart, {ordinal} of {total})',
    triforceGoal: '{item} ({ordinal} of {required}, {total} available)',
  },
  arrivals: {
    delivered: ['{item}, by way of {place}. No chest required.', '{item}, from {place}.', '{item}.'],
    fromServer: ['The server sent you {item}!'],
    online: ['{player} turned up your {item} over in their world.'],
    junk: ['It is {item}. The pool can be cruel.'],
    money: ['It is {item}. Good money for your wallet.'],
    trap: ['It was a trap: {item}.'],
    progressive: ['Your {item} is better than it was.'],
    sentItem: '{item} sent to {player}!',
    sentAlone: 'Sent to {player}!',
    hidden: {
      online: ['Another player turned up your {item} over in their world.'],
      sentItem: '{item} sent to another player.',
      sentAlone: 'Sent to another player.',
    },
  },
  flavours: {
    'small-key': {
      first: ['{item}, out of {place}. That is the first of them.', '{item}, out of {place}.', '{item}.'],
      plain: ['{item}, out of {place}.', '{item}, out of {place}.', '{item}.'],
      last: ['{item}, out of {place}. Not a locked door left.', '{item}, out of {place}.', '{item}.'],
    },
    'dungeon-item': { plain: ['{place} was keeping {item} for you.', '{item}, from {place}.', '{item}.'] },
    'heart-piece': {
      plain: ['{item}, chipped out of {place}.', '{item}, from {place}.', '{item}.'],
      last: ['{item}, the last of them out of {place}.', '{item}, from {place}.', '{item}.'],
    },
    'heart-container': {
      plain: ['{item}! One more heart, out of {place}.', '{item}! From {place}.', '{item}!'],
      last: ['{item}! The last heart there is, out of {place}.', '{item}! From {place}.', '{item}!'],
    },
    bottle: {
      plain: ['{item}, empty and waiting, from {place}.', '{item}, from {place}.', '{item}.'],
      last: ['{item}, empty and waiting, from {place}. A full rack now.', '{item}, from {place}.', '{item}.'],
    },
    'filled-bottle': {
      plain: ['{item}, already filled, from {place}.', '{item}, from {place}.', '{item}.'],
      last: ['{item}, already filled, from {place}. A full rack now.', '{item}, from {place}.', '{item}.'],
    },
    crystal: {
      plain: ['{item} rises out of {place}.', '{item}, from {place}.', '{item}!'],
      last: ['{item} rises out of {place}. That was the last one.', '{item}, from {place}.', '{item}!'],
    },
    pendant: {
      plain: ['{item}! {place} kept it safe.', '{item}! From {place}.', '{item}!'],
      last: ['{item}! {place} kept it safe. All three, at last.', '{item}! From {place}.', '{item}!'],
    },
    triforce: { plain: ['{item}, prised out of {place}.', '{item}, from {place}.', '{item}.'] },
    progressive: {
      plain: ['{item}! {place} had been holding out on you.', '{item}! From {place}.', '{item}!'],
      last: ['{item}! Nothing left to improve, out of {place}.', '{item}! From {place}.', '{item}!'],
    },
    quiver: {
      plain: ['{item}! Out of {place}, and the bow is worth carrying now.', '{item}! From {place}.', '{item}!'],
    },
    standard: { plain: ['{item}! Hidden in {place} all this time.', '{item}! From {place}.', '{item}!'] },
    giver: { plain: ['{item}! {place} had it all this time.', '{item}! From {place}.', '{item}!'] },
  },
  capacity: {
    climb: {
      explosives: 'Your [bomb bag] holds more now. {from} > {to} bombs',
      projectiles: 'Your [quiver] holds more now. {from} > {to} arrows',
      meter: 'Your [magic meter] goes deeper now. {from} > {to}',
      wallet: 'Your [wallet] holds more now. {from} > {to} rupees',
    },
    tiers: { one: '{count} tier', other: '{count} tiers' },
    atCeiling: '{climb}. That is the ceiling.',
    belowCeiling: '{climb}. {max} is the ceiling.',
    climbOnly: '{climb}.',
    meterLevels: ['none', 'normal', 'half', 'quarter'],
  },
  pond: {
    freeToss: ['This toss is on the house. In it goes.', 'This toss is free.'],
    paidToss: ['The water asks {rupees} for this toss. Into the water.', '{rupees} for this toss.'],
    consolation: [
      'Nothing rises this time. Take {rupees} back for your trouble.',
      'No luck this time. Take {rupees} back.',
      '{rupees} back.',
    ],
    awardMore: [
      'I will make your wish come true. The water still holds more for you.',
      'I will make your wish come true. The water holds more.',
      'Your wish is granted. More waits below.',
    ],
    awardLast: [
      'I will make your wish come true. That was the last the water held.',
      'I will make your wish come true. The water is empty now.',
      'Your wish is granted. The water is empty now.',
    ],
    closed: ['The water has nothing left to give you. Keep your rupees.', 'The water has nothing left to give.'],
    wishAward: [
      'You have no need to throw anything in. The water has kept its gifts for you.',
      'The water has kept its gifts for you.',
    ],
    wishClosed: ['The water has given you all it held. There is nothing more.', 'The water has nothing more to give.'],
  },
  demand: {
    amounts: {
      rupees: { one: '{count} rupee', other: '{count} rupees' },
      arrows: { one: '{count} arrow', other: '{count} arrows' },
      bombs: { one: '{count} bomb', other: '{count} bombs' },
      hearts: { one: '{count} heart', other: '{count} hearts' },
    },
    bottles: {
      'red-potion': { one: 'a bottle of Red Potion', other: '{count} bottles of Red Potion' },
      'green-potion': { one: 'a bottle of Green Potion', other: '{count} bottles of Green Potion' },
      'blue-potion': { one: 'a bottle of Blue Potion', other: '{count} bottles of Blue Potion' },
      fairy: { one: 'a Fairy in a bottle', other: '{count} Fairies in bottles' },
      bee: { one: 'a Bee in a bottle', other: '{count} Bees in bottles' },
    },
    pronoun: { one: 'it', other: 'them' },
    free: {
      ask: ['The water holds a gift for you. This one is free.', 'This gift is free.'],
      prompt: ['Will you take it?'],
      yes: 'Take it',
      award: ['This gift is yours.'],
    },
    itemAsk: [
      'The water holds a gift for you. Show it the {item} first. It goes straight back.',
      'The water holds a gift for you. Show it the {item} first.',
      'Show me the {item}, and I will give it back.',
      'Show me the {item}.',
      'The {item}.',
    ],
    itemPrompt: ['Show me the {item}?', 'Will you show it?', 'Show it?'],
    itemRefuse: ['You do not have the {item}. Come back when you do.', 'Come back with the {item}.', 'The {item}, first.'],
    itemAward: [
      'I give the {item} back to you, and a gift with it.{closing}',
      'The {item} goes back to you, with a gift.{closing}',
      'The {item} goes back, with a gift.',
    ],
    goodsAsk: [
      'The water holds a gift for you. It asks for {want} first. Throw {it} in.',
      'The water holds a gift for you. It asks for {want}.',
      'The water asks for {want}. Will you throw {it} in?',
      'The water asks for {want}.',
      '{Want}.',
    ],
    amountPrompt: ['Throw in {want}?', 'Will you throw {it} in?', 'Throw {it} in?'],
    bottlePrompt: ['Will you throw {it} in?', 'Throw {it} in?'],
    goodsRefuse: ['You do not have {want}. Come back when you do.', 'Come back with {want}.', '{Want}, first.'],
    goodsAward: ['The water accepts your offering. This gift is yours.', 'The water accepts your offering.'],
    closingMore: 'The water holds more.',
    closingLast: 'The water is empty now.',
    yes: 'Throw {it} in',
    show: 'Show it',
    no: 'Not now',
  },
};

export { ENGLISH_TEXTS };
