/* @layer renderer-hud @kind constants */
import type { BirdLandings } from '@rotp/game-core';
import type { HudHeroPose, HudMenuEffect, HudMenuPress, HudScreenSide } from '@rotp/hud';
import { FLOOR_ENTRY, ROOM_ENTRY } from '@app/game/map-view';
import type { StickTilt } from '@app/input/menu-presses';
import type { GameSnapshot, MenuEngine, WayPresses } from './LayoutMenuView.type';

const HERO_ACTIONS: readonly { pose: HudHeroPose; action: number; frame: number }[] = [
  { pose: 'stand', action: 0x00, frame: 0 },
  { pose: 'walk', action: 0x00, frame: 1 },
  { pose: 'swing', action: 0x02, frame: 0 },
  { pose: 'use', action: 0x06, frame: 0 },
];

const HERO_FACING = 1;

const NOTHING_DRAWN: Omit<MenuEngine, 'send'> = {
  assignment: () => null, placed: [], focus: null, numbers: {}, canPress: () => false, zoomWay: () => 0,
};

const NOT_TAKEN: GameSnapshot = { url: null, taken: false };

const HIDDEN_SCALE = 0.96;

const SLOW_STEP_MS = 100;

const SHORTEST_STEP_MS = 16;

const QUICK_CANCEL: HudMenuPress = 'cancel';

const REPEAT_DELAY_MS = 350;

const REPEAT_EVERY_MS = 120;

const SLIDE_OUT: Readonly<Record<HudScreenSide, string>> = {
  left: 'translateX(-100%)', right: 'translateX(100%)', top: 'translateY(-100%)', bottom: 'translateY(100%)',
};

const PRESSED_MS = 260;

const OPTIONS_PAGE = 'game/picture';

const NO_LANDINGS: BirdLandings = { light: [], dark: [] };

const MAP_EFFECTS: ReadonlySet<HudMenuEffect['do']> = new Set([
  'step-floor', 'show-floor', 'step-zoom', 'set-pin', 'other-world', 'step-landing', 'fly', 'landing-order',
]);

const STEER: WayPresses = { up: 'up', down: 'down', left: 'left', right: 'right' };

const LOOK: WayPresses = { up: 'look-up', down: 'look-down', left: 'look-left', right: 'look-right' };

const PAN_PER_SECOND = 0.8;

const LONGEST_PAN_MS = 50;

const LOOK_PER_SECOND = 1.1;

const HOLD_ZOOM = 0.0014;

const STICK_AT_REST: StickTilt = { x: 0, y: 0 };

const ROOM_ADDRESS = new RegExp(`#${ROOM_ENTRY}(\\d+)`);

const FLOOR_ADDRESS = new RegExp(`#${FLOOR_ENTRY}(\\d+)`);

export {
  FLOOR_ADDRESS, HERO_ACTIONS, HERO_FACING, HIDDEN_SCALE, HOLD_ZOOM, LONGEST_PAN_MS, LOOK, LOOK_PER_SECOND, MAP_EFFECTS, NO_LANDINGS, NOTHING_DRAWN, NOT_TAKEN, OPTIONS_PAGE,
  PAN_PER_SECOND,
  PRESSED_MS, QUICK_CANCEL, REPEAT_DELAY_MS, REPEAT_EVERY_MS, ROOM_ADDRESS, SHORTEST_STEP_MS, SLIDE_OUT, SLOW_STEP_MS, STEER, STICK_AT_REST,
};
