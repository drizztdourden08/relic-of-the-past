/* @layer bridge-wasm @kind constants */
import { FEATURES_BY_ID } from '@rotp/features';
import { SNES_BUTTON_BITS } from '@rotp/game-data';

const DEVELOPER_GATE_WORD = 0;

const DEVELOPER_BIT = FEATURES_BY_ID.developerToolsEnabled?.bit ?? 0;

const HOOK_PREFIX = '__on';

const BOOT_FRAMES = 4;

const PLAY_WAIT_FRAMES = 600;

const CONFIRM_ROUNDS = 160;

const CONFIRM_HELD_FRAMES = 3;

const CONFIRM_RELEASED_FRAMES = 8;

const CONFIRM_INPUT = 1 << SNES_BUTTON_BITS.A;

const ENTER_FILE_EMPTY = -3;

export {
  BOOT_FRAMES, CONFIRM_HELD_FRAMES, CONFIRM_INPUT, CONFIRM_RELEASED_FRAMES, CONFIRM_ROUNDS, DEVELOPER_BIT,
  DEVELOPER_GATE_WORD, ENTER_FILE_EMPTY, HOOK_PREFIX, PLAY_WAIT_FRAMES,
};
