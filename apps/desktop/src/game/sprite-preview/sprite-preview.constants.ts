/* @layer bridge-wasm @kind constants */
import { FEATURES_BY_ID } from '@rotp/features';
import type { ScreenId } from '@rotp/game-data';

const SPRITE_GATE_WORD = 4;

const SPRITE_GATE_BITS = FEATURES_BY_ID.spriteReplacement?.bit ?? 0;

const CHEAT_GATE_WORD = 3;

const CHEAT_GATE_BITS = 5;

const ITEM_PREVIEW_SCREEN: ScreenId = 'screen-103';

const ITEM_PREVIEW_STAGE = 2;

const PREVIEW_PLAYER = 'LINK';

const PREVIEW_STAGES = [2, 3, 1, 0] as const;

const PREVIEW_PLACES = 12;

const SETTLE_FRAMES = 30;

const WAKE_FRAMES = 2;

const BELOW_SPRITE = 16;

const QUARTER_SIZE = 256;

const ROOM_PATCH_MARGIN = 24;

const PREVIEW_WIDTH = 400;

const CHANNELS = 4;

const SOLID = 255;

export {
  BELOW_SPRITE, CHANNELS, CHEAT_GATE_BITS, CHEAT_GATE_WORD, ITEM_PREVIEW_SCREEN, ITEM_PREVIEW_STAGE,
  PREVIEW_PLACES, PREVIEW_PLAYER, PREVIEW_STAGES, PREVIEW_WIDTH, QUARTER_SIZE, ROOM_PATCH_MARGIN,
  SETTLE_FRAMES, SOLID, SPRITE_GATE_BITS, SPRITE_GATE_WORD, WAKE_FRAMES,
};
