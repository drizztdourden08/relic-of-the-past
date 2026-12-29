/* @layer renderer-components @kind constants */
import type { StatusTone } from '@drizztdourden08/tessera/primitives';
import type { OsKind } from '@drizztdourden08/brock-core';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { PictureTiming, RouteId, ServerFault } from '@rotp/stream-views';
import type { RouteGroup, ServerPhase, SoundChoice, SoundSettings } from './StreamViews.type';

const ROUTE_GROUPS: readonly RouteGroup[] = [
  { id: 'game', routes: ['game', 'game-no-hud'] },
  { id: 'hud', routes: ['hud', 'minimap', 'map', 'dialog', 'notices'] },
  { id: 'trackers', routes: ['checks', 'inventory', 'items', 'controls', 'music', 'sound'] },
  { id: 'run', routes: ['timer', 'run', 'seed'] },
];

const ROUTE_NOTES: Partial<Record<RouteId, MessageKey>> = {
  timer: 'stream-views:note.timer',
  run: 'stream-views:note.timer',
  seed: 'stream-views:note.seed',
  music: 'stream-views:note.music',
  minimap: 'stream-views:note.minimap',
  map: 'stream-views:note.map',
};

const TIMINGS: readonly PictureTiming[] = ['in-step', 'fastest'];

const PRIORITY_SYSTEMS: readonly OsKind[] = ['windows', 'linux'];

const ACTIVE_DEVICE = 'active';

const PHASE_TONES: Readonly<Record<ServerPhase, StatusTone>> = {
  off: 'neutral',
  starting: 'warning',
  on: 'success',
  error: 'danger',
};

const SOUND_SETTINGS: Readonly<Record<SoundChoice, SoundSettings>> = {
  computer: { sound: 'computer', keepLocalSound: false },
  stream: { sound: 'stream', keepLocalSound: false },
  both: { sound: 'stream', keepLocalSound: true },
};

const SOUND_CHOICES: readonly SoundChoice[] = ['computer', 'stream', 'both'];

const FAULT_KEYS: Readonly<Record<ServerFault, MessageKey>> = {
  'port-in-use': 'stream-views:fault.port',
  'server-stopped': 'stream-views:fault.stopped',
};

const COLOR_PRESETS: readonly { value: string; label: MessageKey }[] = [
  { value: 'transparent', label: 'stream-views:option.bg.transparent' },
  { value: '000000', label: 'stream-views:option.bg.black' },
  { value: '00ff00', label: 'stream-views:option.bg.green' },
  { value: 'ff00ff', label: 'stream-views:option.bg.magenta' },
];

const LAYOUT_ID_SHAPE = /^[\w-]{1,64}$/;

const FIRST_ROUTE: RouteId = 'game';

const HIDDEN = '******';

const STREAM_CANVAS = { width: 1920, height: 1080 } as const;

const LAYOUT_STORAGE_KEY = 'stream-views';
const LIST_WIDTH = 360;

export { ACTIVE_DEVICE, PRIORITY_SYSTEMS, ROUTE_NOTES, TIMINGS, COLOR_PRESETS, FAULT_KEYS, FIRST_ROUTE, HIDDEN, LAYOUT_ID_SHAPE, LAYOUT_STORAGE_KEY, LIST_WIDTH, PHASE_TONES, ROUTE_GROUPS, SOUND_CHOICES, SOUND_SETTINGS, STREAM_CANVAS };
