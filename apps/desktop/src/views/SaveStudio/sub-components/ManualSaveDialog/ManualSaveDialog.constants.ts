/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { ScreenKind } from '@rotp/game-data';
import type { RefusalReason } from '@rotp/game-core';
import type { ManualSaveFailure } from '@app/game/save-studio-build';
import type { BuildState, FacingChoice, ManualForm, PositionMode } from './ManualSaveDialog.type';

const POSITION_MODES: readonly PositionMode[] = ['arrival', 'tile', 'px'];

const MODE_KEYS: Record<PositionMode, MessageKey> = {
  arrival: 'save-studio-manual:position.arrival',
  tile: 'save-studio-manual:position.tile',
  px: 'save-studio-manual:position.px',
};

const MODE_HINT_KEYS: Record<PositionMode, MessageKey> = {
  arrival: 'save-studio-manual:position.hint.arrival',
  tile: 'save-studio-manual:position.hint.tile',
  px: 'save-studio-manual:position.hint.px',
};

/** The largest coordinate a mode takes: the widest area is 1024 pixels, 128 tiles of 8. */
const MODE_MAX: Record<PositionMode, number> = { arrival: 0, tile: 127, px: 1023 };

const FACINGS: readonly FacingChoice[] = ['keep', 'up', 'down', 'left', 'right'];

const FACING_KEYS: Record<FacingChoice, MessageKey> = {
  keep: 'save-studio-manual:facing.keep',
  up: 'save-studio-manual:facing.up',
  down: 'save-studio-manual:facing.down',
  left: 'save-studio-manual:facing.left',
  right: 'save-studio-manual:facing.right',
};

const GROUP_KEYS: Record<ScreenKind, MessageKey> = {
  overworld: 'save-studio-manual:screen.group.overworld',
  dungeon: 'save-studio-manual:screen.group.dungeon',
  interior: 'save-studio-manual:screen.group.interior',
};

const FAILURE_KEYS: Record<ManualSaveFailure, MessageKey> = {
  'no-rom': 'save-studio-manual:failure.no-rom',
  'no-assets': 'save-studio-manual:failure.no-assets',
  'core-failed': 'save-studio-manual:failure.core-failed',
  'empty-file': 'save-studio-manual:failure.empty-file',
  'never-in-play': 'save-studio-manual:failure.never-in-play',
  'place-refused': 'save-studio-manual:failure.place-refused',
  'capture-failed': 'save-studio-manual:failure.capture-failed',
  'not-written': 'save-studio-manual:failure.not-written',
};

/** The reasons the teleport tool gives for a position Link cannot stand on. */
const REASON_KEYS: Partial<Record<RefusalReason, MessageKey>> = {
  'out-of-bounds': 'save-studio-manual:reason.out-of-bounds',
  wall: 'save-studio-manual:reason.wall',
  pit: 'save-studio-manual:reason.pit',
  'deep-water': 'save-studio-manual:reason.deep-water',
  ledge: 'save-studio-manual:reason.ledge',
  'trigger-tile': 'save-studio-manual:reason.trigger-tile',
};

const FIRST_FORM: Omit<ManualForm, 'name'> = { screenId: null, mode: 'arrival', x: 0, y: 0, facing: 'down' };

const IDLE: BuildState = { phase: 'idle' };

const BUILDING: BuildState = { phase: 'building' };

const NAME_PREFIX = 'test-';

const NAME_FALLBACK = 'save';

const NAME_MAX = 60;

/** Every run of characters that is neither a letter nor a digit, in any script. */
const NAME_BREAKS = /[^\p{L}\p{N}]+/gu;

const NAME_EDGES = /^-+|-+$/g;

export {
  BUILDING, FACINGS, FACING_KEYS, FAILURE_KEYS, FIRST_FORM, GROUP_KEYS, IDLE, MODE_HINT_KEYS, MODE_KEYS, MODE_MAX,
  NAME_BREAKS, NAME_EDGES, NAME_FALLBACK, NAME_MAX, NAME_PREFIX, POSITION_MODES, REASON_KEYS,
};
