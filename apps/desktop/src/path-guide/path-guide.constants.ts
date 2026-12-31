/* @layer renderer-lib @kind constants */
import type { PathStep } from '@app/stores/path-guide-store';
import type { PathReply } from './path-guide.type';

const PATH_ACTION = 'rotp-path-to-check';

const NO_PATH_KNOWN: PathReply = { kind: 'unknown' };

const NO_PALACE = 0xff;
const STAGE_AFTER_RESCUE = 2;
const ROOM_COUNT = 0x128;
const ROOM_SEEN_BITS = 0x0f;
const NEAR_CELLS: readonly (readonly [down: number, right: number])[] = [[0, 0], [0, 1], [0, -1], [1, 0], [-1, 0]];

const CELL_PX = 8;
const FEET_RIGHT = 8;
const FEET_DOWN = 16;
const CELL_LIFT = 8;
const EXIT_PX = 18;

const WALK_STEPS: readonly (readonly [right: number, down: number])[] = [[0, -1], [0, 1], [-1, 0], [1, 0]];

const DOOR_NEED = 'door:';
const OUTWARD: ReadonlySet<string> = new Set(['door', 'room', 'leave']);
const DOOR_KINDS:ReadonlySet<string> = new Set(['door', 'stairs', 'entrance', 'border', 'edge']);

const STEP_KINDS: readonly PathStep[] = ['whirlpool', 'warp', 'hole', 'hookshot', 'mirror'];

const USED_STEPS: ReadonlySet<PathStep> = new Set<PathStep>(['hookshot', 'mirror']);
const ARRIVED_PX = 12;
const ARRIVED_SECONDS = 0.5;

const GROW_PX_PER_SECOND = 420;
const GROW_START = 24;
const FADE_SECONDS = 0.55;
const STRAY_PX = 22;
const STRAY_SECONDS = 0.5;
const SKIP_PX = 96;
const DARK_LIGHT = 0.55;
const SETTLE_FRAMES = 6;
const WAIT_FRAMES = 20;
const RETRY_PX = 12;
const LOOK_AGAIN_FRAMES = 60;
const PATIENT_LOOKS = 2;
const LEAST_CELLS = 2;
const LEAST_FIELD = 12;
const WORK_CELLS = 3;
const DOOR_CELLS = 8;
const LONGEST_STEP = 0.1;
const PERCENT = 100;
const NEWS_SECONDS = 4;
const SECOND_MS = 1000;
const HUD_FRAMES = 6;
const GAME_FRAMES = 60;

export {
  ARRIVED_PX, ARRIVED_SECONDS, CELL_LIFT, CELL_PX, DARK_LIGHT, DOOR_CELLS, DOOR_KINDS, DOOR_NEED, EXIT_PX, FADE_SECONDS, FEET_DOWN, FEET_RIGHT, GAME_FRAMES, GROW_PX_PER_SECOND, GROW_START, HUD_FRAMES,
  LEAST_CELLS, LEAST_FIELD, LONGEST_STEP, LOOK_AGAIN_FRAMES, NEAR_CELLS, NEWS_SECONDS, NO_PALACE, NO_PATH_KNOWN, OUTWARD, PATH_ACTION, PATIENT_LOOKS, PERCENT, RETRY_PX, ROOM_COUNT, ROOM_SEEN_BITS, SECOND_MS, SETTLE_FRAMES, SKIP_PX,
  STAGE_AFTER_RESCUE, STEP_KINDS, STRAY_PX, STRAY_SECONDS, USED_STEPS, WAIT_FRAMES, WALK_STEPS, WORK_CELLS,
};
