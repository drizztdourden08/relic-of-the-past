/* @layer packages @kind constants */
import { FIRST_RULE_ITEM } from '../../items/mod-items.constants';

const TRIAL_FRAMES = 90;
const NOTE_EVERY_FRAMES = 30;
const HEAVY_STEPS = 30_000;
const TRIAL_SEED = 1;
const TRIAL_LINE = 0x2000;
const TRIAL_ENTRANCE = 134;
const GAME_BYTES = 0x20000;

const IN_PLAY = [[0x20, 120], [0x22, 120], [0xf360, 50], [0xf362, 50], [0xf36c, 24]] as const;

const IN_OWN_ROOM = [...IN_PLAY, [0x1b, 1], [0xa0, 0x29], [0xa1, 1], [0x10e, TRIAL_ENTRANCE], [0xf36d, 24]] as const;

const TRIAL_PLACES: readonly (readonly (readonly [at: number, value: number])[])[] = [
  [...IN_PLAY, [0x10, 7], [0x1b, 1], [0xa0, 4], [0xf36d, 24]],
  [...IN_PLAY, [0x10, 7], [0x1b, 1], [0xa0, 4], [0xf36d, 4]],
  [...IN_PLAY, [0x10, 9], [0x1b, 0], [0x8a, 3], [0xf36d, 24]],
  [...IN_PLAY, [0x10, 14], [0x11, 2], [0x1b, 1], [0xa0, 5], [0xf36d, 12]],
  [...IN_OWN_ROOM, [0x10, 7]],
  [...IN_OWN_ROOM, [0x10, 14], [0x11, 2]],
];

const MOST_VARIANTS = 12;

const TRIAL_CALLS: Readonly<Record<string, { value: number; about: number }>> = {
  hurt: { value: 8, about: 0 }, fall: { value: 8, about: 0 }, harm: { value: 8, about: 0x41 }, drop: { value: 0xd8, about: 0 },
  price: { value: 100, about: 0 }, walk: { value: 24, about: 0 }, music: { value: 2, about: 1 }, magic: { value: 8, about: 0 },
  chest: { value: 0x24, about: 8 }, song: { value: 2, about: 0 }, sound: { value: 1, about: 1 }, shop: { value: 50, about: 0 },
  room: { value: 1, about: 2 }, talk: { value: TRIAL_LINE, about: 0 }, found: { value: FIRST_RULE_ITEM, about: 0 }, item: { value: 0x24, about: 0 }, killed: { value: 0x41, about: 0 },
};

const NO_CALL = { value: 0, about: 0 } as const;

const SPRITE_TYPE_SHIFT = 8;

export { GAME_BYTES, HEAVY_STEPS, MOST_VARIANTS, NO_CALL, NOTE_EVERY_FRAMES, SPRITE_TYPE_SHIFT, TRIAL_CALLS, TRIAL_ENTRANCE, TRIAL_FRAMES, TRIAL_LINE, TRIAL_PLACES, TRIAL_SEED };
