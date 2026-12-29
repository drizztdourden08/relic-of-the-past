/* @layer shared-game @kind data */
import type { HintTexts } from './hint-texts.type';

const ENGLISH_HINTS: HintTexts = {
  place: ['{place} holds {item}.'],
  giver: ['{place} has {item}.', '{place}: {item}.'],
  pair: [
    'The two west chests of {dungeon} hold {first} and {second}.',
    '{dungeon}, west chests: {first} and {second}.',
  ],
  item: ['{item} waits at this place: {place}.', '{item}: {place}.'],
  owned: '{item} for {player}',
  ownedAlone: 'an item for {player}',
  far: ['{item} waits in the world of {player}: {place}.', '{item}: {place}, world of {player}.'],
  farGiver: ['{place} in the world of {player} has {item}.', '{place}, world of {player}: {item}.'],
  farAlone: ['{item} waits in the world of {player}.'],
  hidden: {
    owned: '{item} for another player',
    ownedAlone: 'an item for another player',
    far: ['{item} waits in the world of another player: {place}.', '{item}: {place}, world of another player.'],
    farAlone: ['{item} waits in the world of another player.'],
  },
  sign: {
    on: ['The telepathic tiles may hold a hint for your journey.'],
    full: ['Every telepathic tile holds a hint for your journey.'],
  },
  fillers: [
    ['The stone is quiet today. Even stones need a rest.'],
    ['Cut enough grass and you could open a shop.'],
    ['A cucco never forgets a face. Walk on.'],
    ['This wall is older than the castle, and in better shape.'],
    ['You read all of this? A chest would have been quicker.'],
    ['A hero trained here once. The pots did not survive it.'],
    ['Sit down for a while. The maze will wait for you.'],
    ['A map helps most when somebody looks at it.'],
    ['Old heroes wrote their names here. The rain took them.'],
    ['If you hear water, your feet will soon be wet.'],
  ],
};

export { ENGLISH_HINTS };
