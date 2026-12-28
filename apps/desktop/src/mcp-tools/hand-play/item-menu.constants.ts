/* @layer renderer-app @kind constants */
import { SRM_MUSHROOM_BEHIND_POWDER, SRM_SHARED_SLOTS } from '@rotp/game-core';
import { SHARED_SLOT } from '@rotp/game-data';

const MODULE_RAM = 0x10;
const SUBMODULE_RAM = 0x11;
const MENU_STEP_RAM = 0x200;

const MENU_MODULE = 0x0e;
const ITEM_MENU_SUBMODULE = 1;
const INPUT_STEPS: readonly number[] = [4, 10];

const MENU_TAP_FRAMES = 3;
const MENU_RELEASE_FRAMES = 2;
const MENU_POLL_FRAMES = 2;
const MENU_WAIT_FRAMES = 120;
const MENU_MAX_MOVES = 24;
const MENU_CLOSE_TRIES = 3;

const ITEM_RAM = 0xf340;
const BOTTLES_RAM = 0xf35c;
const BOTTLE_COUNT = 4;
const SHARED_SLOT_VALUES: Readonly<Record<string, readonly number[]>> = {
  shovel: [1], flute: [2, 3], mushroom: [1], powder: [2],
};
const SHARED_SLOT_RECORDS: Readonly<Record<string, { address: number; bit: number }>> = {
  shovel: { address: SRM_SHARED_SLOTS, bit: SHARED_SLOT.shovel },
  flute: { address: SRM_SHARED_SLOTS, bit: SHARED_SLOT.flute },
  mushroom: { address: SRM_MUSHROOM_BEHIND_POWDER, bit: 1 },
  powder: { address: SRM_MUSHROOM_BEHIND_POWDER, bit: 2 },
};
const SWAP_BUTTON = 'A';

const MENU_NEEDS_PLAY = 'a Y item and the item menu need normal play, so nothing was pressed: call rotp_wait_until play first';
const APP_MENU_ON = 'the Modern HUD style draws the pause menu, so this tool cannot pick an item in it: choose another HUD '
  + 'style for the profile, then call again';
const MENU_MISSED = 'the item menu never reached that item; the menu is closed again and nothing was used';
const MENU_TIMED_OUT = 'the time of one call was over before the cursor reached that item; the menu is closed again and '
  + 'nothing was used: call again with the same arguments, and the cursor goes on from where it stopped';
const MENU_STUCK = 'the item menu did not close: press Start with rotp_press, then read rotp_game_state';

export {
  APP_MENU_ON, BOTTLE_COUNT, BOTTLES_RAM, INPUT_STEPS, ITEM_MENU_SUBMODULE, ITEM_RAM, MENU_CLOSE_TRIES, MENU_MAX_MOVES,
  MENU_MISSED, MENU_MODULE, MENU_NEEDS_PLAY, MENU_POLL_FRAMES, MENU_RELEASE_FRAMES, MENU_STEP_RAM, MENU_STUCK,
  MENU_TAP_FRAMES, MENU_TIMED_OUT, MENU_WAIT_FRAMES, MODULE_RAM, SHARED_SLOT_RECORDS, SHARED_SLOT_VALUES,
  SUBMODULE_RAM, SWAP_BUTTON,
};
