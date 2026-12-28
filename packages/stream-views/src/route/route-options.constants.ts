/* @layer shared-config @kind constants */
import type { RouteOption } from './route.type';

const TRANSPARENT = 'transparent';

const NAME_SHAPE = /^[\w-]{0,64}$/;

const COLOR_SHAPE = /^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

const SWITCH_WORDS: ReadonlyMap<string, boolean> = new Map([
  ['1', true], ['true', true], ['on', true], ['0', false], ['false', false], ['off', false],
]);

const PICTURE_SIZE_FALLBACK = { width: 1024, height: 896 } as const;

const BACKGROUND: RouteOption = { key: 'bg', kind: 'color', initial: TRANSPARENT };

const SCALE: RouteOption = { key: 'scale', kind: 'number', min: 0, max: 8, initial: 0 };

const ROWS: RouteOption = { key: 'rows', kind: 'number', min: 1, max: 20, initial: 5 };

const SHOW_NAME: RouteOption = { key: 'name', kind: 'switch', initial: true };

export { BACKGROUND, COLOR_SHAPE, NAME_SHAPE, PICTURE_SIZE_FALLBACK, ROWS, SCALE, SHOW_NAME, SWITCH_WORDS, TRANSPARENT };
