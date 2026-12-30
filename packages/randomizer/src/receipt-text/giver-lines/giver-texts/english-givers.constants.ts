/* @layer shared-game @kind data */
import type { GiverTexts } from './giver-texts.type';

const ENGLISH_GIVERS: GiverTexts = {
  uncle: [
    ['Unnh... I did not want you involved in this... I told you to stay in the house...'],
    ['Take this and listen: {item}.', '{item}. Take it and listen.'],
    ['You can focus power in a sword: hold the swing, then release it.'],
    ['You can do it. Save the Princess... Zelda is your... ...'],
  ],
  zoraGreets: {
    ask: ['Wah ha ha. What do you want, little man? Do you have something to ask me?'],
    prompt: ['What do you want?'],
    yes: 'What do you sell?',
    no: 'I just dropped by',
  },
  zoraPrice: {
    ask: ['Wah ha ha. Nothing is free here. I sell this for {price} Rupees: {item}.', '{price} Rupees for this: {item}.'],
    prompt: ['What do you do?'],
    yes: 'Pay {price} Rupees',
    no: 'Quit after all',
  },
  zoraFree: {
    ask: ['Wah ha ha. Today I ask nothing for this: {item}.', 'This costs nothing: {item}.'],
    prompt: ['What do you do?'],
    yes: 'Take it',
    no: 'Quit after all',
  },
  zoraSells: [
    ['Wah ha ha. Here you are: {item}. You get a free bonus with it.', 'Here you are: {item}.'],
    ['You may use the magic water ways of the sea folk. They link lakes and rivers.'],
    ['When you see a whirlpool, jump in. Who knows where you will surface?'],
  ],
  sickKid: [
    ['I can\'t go out because I\'m sick... Cough cough...'],
    ['People say I caught this cold from the evil air off the mountain... Sniff sniff...'],
    ['I have this for you: {item}. I can\'t use it in bed.', 'This is for you: {item}.'],
  ],
  oldMan: [
    ['The missing maidens are still alive. I believe that a Hero will rescue them...'],
    ['Uhh... I talked too much. Thank you for your kindness to an old man.'],
    ['Uhh... I wanted to give you this: {item}.', 'This is for you: {item}.'],
  ],
  stumpy: [['Then I will give you this: {item}. Good luck.', 'This is for you: {item}.']],
  mazeStart: [['Welcome to the maze. Reach the end of it within {seconds} seconds and you get this: {item}.', 'Reach the end within {seconds} seconds and this is yours: {item}.'], ['Your time starts now. Run.']],
  mazeRace: [['You qualified. Congratulations. I present you with this: {item}!', 'You qualified. This is yours: {item}!']],
  merchantOffers: {
    ask: ['Step right up. I\'ve got this for the low, low price of {price} Rupees: {item}!', '{price} Rupees for this: {item}!'],
    prompt: ['Interested?'],
    yes: 'I\'ll take it',
    no: 'Don\'t need it',
  },
  merchantFree: {
    ask: ['Step right up. This one costs you nothing: {item}!', 'This is free: {item}!'],
    prompt: ['Interested?'],
    yes: 'I\'ll take it',
    no: 'Don\'t need it',
  },
  merchantSoldOut: [['I\'m all sold out. Come back later, OK?']],
  smithsWelcome: {
    ask: ['Hey you. Welcome. You can ask us to do anything.'],
    prompt: ['What can we do for you?'],
    yes: 'Make something for me',
    no: 'I just dropped by',
  },
  smithsAlone: [['If my lost partner returns, we can work again. But now I can\'t do anything for you.']],
  smithsTogether: [
    ['Oh... Happy days are here again. You found my partner. We are very happy now...'],
    ['Drop by here again. Then we will make something for you.'],
  ],
  smithsOffer: {
    ask: ['We can make this for you: {item}. It is a big discount, only 10 Rupees.', '10 Rupees for this: {item}!'],
    prompt: ['Is it a deal?'],
    yes: 'Pay 10 Rupees',
    no: 'Wait a minute',
  },
  smithsAskAgain: { ask: ['Are you sure?'], prompt: ['Are you sure?'], yes: 'Yes', no: 'I changed my mind' },
  smithsDone: [['Our work is done: {item}! Now hold it.', 'Our work is done: {item}!']],
  generousGuy: [['Take this, but don\'t tell anyone: {item}. Keep it between us, OK?', 'Take this: {item}. Keep it between us.']],
  capeSign: [['I\'ll give this to the person who wears the Cape: {item}.', 'For the person in the Cape: {item}.']],
  tablet: [['Hold up the Master Sword and you will get this: {item}.', 'Hold up the Master Sword for this: {item}.']],
  bombShop: [['Fresh wares on the counter. Please buy \'em, mister.']],
  bombShopWithSuperBomb: [
    ['Fresh wares on the counter. Please buy \'em, mister.'],
    ['I also have a new Super Bomb in stock for only 100 Rupees. Please buy it too.'],
  ],
};

export { ENGLISH_GIVERS };
