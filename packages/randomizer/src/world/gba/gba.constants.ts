/* @layer shared-game @kind constants */
const RIDDLE_COUNT = 10;

const TECHNIQUE_OFF = 'off';

const GBA_TECHNIQUES = ['pool', 'riddles', 'master', 'start'] as const;

const GBA_SWITCHES = [
  ['bee_shop', 'beeShop'], ['hammer_rocks', 'hammerRocks'], ['mimic_eyegores', 'mimicEyegores'], ['ice_puzzle', 'icePuzzle'],
  ['hidden_room_closed', 'hiddenRoomClosed'], ['palace_heroes', 'palaceHeroes'],
] as const;

export { GBA_SWITCHES, GBA_TECHNIQUES, RIDDLE_COUNT, TECHNIQUE_OFF };
