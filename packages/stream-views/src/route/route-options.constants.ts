/* @layer shared-config @kind constants */
import type { RouteOption } from './route.type';

const TRANSPARENT = 'transparent';

const NAME_SHAPE = /^[\w:-]{0,64}$/;

const COLOR_SHAPE = /^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

const SWITCH_WORDS: ReadonlyMap<string, boolean> = new Map([
  ['1', true], ['true', true], ['on', true], ['0', false], ['false', false], ['off', false],
]);

const PICTURE_SIZE_FALLBACK = { width: 1024, height: 896 } as const;

const BACKGROUND: RouteOption = { key: 'bg', kind: 'color', initial: TRANSPARENT };

const SCALE: RouteOption = { key: 'scale', kind: 'number', min: 0, max: 8, initial: 0 };

const ROWS: RouteOption = { key: 'rows', kind: 'number', min: 1, max: 20, initial: 5 };

const DRAWN = { key: 'view', is: ['controller', 'compact'] } as const;

const ON_CONTROLLER = { key: 'view', is: ['controller'] } as const;

const ON_COMPACT = { key: 'view', is: ['compact'] } as const;

const CONTROLS_OPTIONS: readonly RouteOption[] = [
  { key: 'view', kind: 'choice', values: ['mapping', 'controller', 'compact'], initial: 'controller' },
  { key: 'device', kind: 'name', initial: 'active', when: DRAWN },
  { key: 'names', kind: 'switch', initial: false, when: ON_CONTROLLER },
  { key: 'keyboard', kind: 'choice', values: ['used', 'full'], initial: 'used', when: ON_CONTROLLER },
  { key: 'shown', kind: 'choice', values: ['pressed', 'all'], initial: 'all', when: ON_COMPACT },
  { key: 'line', kind: 'choice', values: ['column', 'row', 'grid'], initial: 'grid', when: ON_COMPACT },
  BACKGROUND,
];

export { BACKGROUND, COLOR_SHAPE, CONTROLS_OPTIONS, NAME_SHAPE, PICTURE_SIZE_FALLBACK, ROWS, SCALE, SWITCH_WORDS, TRANSPARENT };
