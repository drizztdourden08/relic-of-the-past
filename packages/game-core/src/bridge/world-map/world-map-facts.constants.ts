/* @layer bridge-wasm @kind constants */
import type { WorldSignName } from '../../world-map-signs';

const BIRD_PLACES = 8;

const NINTH_LANDING = { number: 9, hostPlace: 16, x: 0xf07, y: 0x115 } as const;

const PLACE_BYTES = 6;

const MARK_BYTES = 8;

const MOST_MARKS = 7;

const MIRROR_AT = PLACE_BYTES;

const BIRD_AT = MIRROR_AT + PLACE_BYTES;

const OFFERS_AT = BIRD_AT + 1 + BIRD_PLACES * 4;

const SWORD_AT = OFFERS_AT + 2;

const MARKS_AT = SWORD_AT + PLACE_BYTES;

const WORLD_FACT_BYTES = MARKS_AT + 1 + MOST_MARKS * MARK_BYTES;

const SIGN_OF_CODE: readonly WorldSignName[] = ['spot', 'pendant-green', 'pendant-red', 'pendant-blue', 'crystal', 'sword', 'tower'];

const STAY = -1;

export { BIRD_AT, BIRD_PLACES, MARK_BYTES, MARKS_AT, MIRROR_AT, NINTH_LANDING, OFFERS_AT, SIGN_OF_CODE, STAY, SWORD_AT, WORLD_FACT_BYTES };
