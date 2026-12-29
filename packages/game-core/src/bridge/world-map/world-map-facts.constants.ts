/* @layer bridge-wasm @kind constants */
import type { WorldSignName } from '../../world-map-signs';

const BIRD_PLACES = 8;

const PLACE_BYTES = 6;

const MARK_BYTES = 7;

const MOST_MARKS = 7;

const MIRROR_AT = PLACE_BYTES;

const BIRD_AT = MIRROR_AT + PLACE_BYTES;

const BIRD_WORLDS_AT = BIRD_AT + 1 + BIRD_PLACES * 4;

const SWORD_AT = BIRD_WORLDS_AT + 1;

const MARKS_AT = SWORD_AT + PLACE_BYTES;

const WORLD_FACT_BYTES = MARKS_AT + 2 + MOST_MARKS * MARK_BYTES;

const SIGN_OF_CODE: readonly WorldSignName[] = ['spot', 'pendant-green', 'pendant-red', 'pendant-blue', 'crystal', 'sword', 'tower'];

const STAY = -1;

const LIGHT_BIT = 1;

const DARK_BIT = 2;

export {
  BIRD_AT, BIRD_PLACES, BIRD_WORLDS_AT, DARK_BIT, LIGHT_BIT, MARK_BYTES, MARKS_AT, MIRROR_AT, SIGN_OF_CODE, STAY, SWORD_AT,
  WORLD_FACT_BYTES,
};
