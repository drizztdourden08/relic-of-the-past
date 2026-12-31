/* @layer shared-game @kind constants */
const RIDDLE_COUNT = 10;

const TECHNIQUE_OFF = 'off';

const GBA_TECHNIQUES = ['pool', 'riddles', 'master', 'start'] as const;

const GBA_SWITCHES = [
  ['bee_shop', 'beeShop', 'beeShop'], ['hammer_rocks', 'hammerRocks', 'hammerBreaksRocks'],
  ['mimic_eyegores', 'mimicEyegores', 'mimicCaveEyegores'], ['ice_puzzle', 'icePuzzle', 'icePuzzle'],
  ['hidden_room_closed', 'hiddenRoomClosed', 'closedHiddenRoom'], ['palace_heroes', 'palaceHeroes', 'palaceHeroesOnly'],
] as const;

export { GBA_SWITCHES, GBA_TECHNIQUES, RIDDLE_COUNT, TECHNIQUE_OFF };
