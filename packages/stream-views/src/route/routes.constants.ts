/* @layer shared-config @kind constants */
import type { RouteDef } from './route.type';
import { BACKGROUND, CONTROLS_OPTIONS, ROWS, SCALE } from './route-options.constants';

const PICTURE = { frames: true, sound: false, size: 'picture', options: [SCALE, BACKGROUND] } as const;

const GAME_NEEDS = ['picture', 'viewport', 'overlays', 'hud', 'dialog', 'look', 'menus', 'navigation'] as const;

const CARD = { width: 420, height: 240 };

const QUIET = { frames: false, sound: false };

const STREAM_ROUTES: readonly RouteDef[] = [
  { id: 'game', path: '/game', ...PICTURE, needs: GAME_NEEDS },
  { id: 'game-no-hud', path: '/game/no-hud', ...PICTURE, bare: true, needs: GAME_NEEDS },
  {
    id: 'hud', path: '/hud', ...QUIET, needs: ['picture', 'hud', 'look'], size: 'picture',
    options: [{ key: 'layout', kind: 'name', initial: '' }, SCALE, BACKGROUND],
  },
  { id: 'minimap', path: '/minimap', ...QUIET, needs: ['hud', 'look'], size: { width: 360, height: 360 }, options: [BACKGROUND] },
  { id: 'map', path: '/map', ...QUIET, needs: ['hud', 'look'], size: { width: 1280, height: 632 }, options: [BACKGROUND] },
  { id: 'dialog', path: '/dialog', ...QUIET, needs: ['dialog', 'look'], size: { width: 1024, height: 336 }, options: [SCALE, BACKGROUND] },
  {
    id: 'notices', path: '/notices', ...QUIET, needs: ['notices', 'look'], size: { width: 640, height: 240 },
    options: [
      { key: 'max', kind: 'number', min: 1, max: 8, initial: 3 }, { key: 'seconds', kind: 'number', min: 1, max: 30, initial: 5 },
      BACKGROUND,
    ],
  },
  {
    id: 'timer', path: '/timer', ...QUIET, needs: ['timer', 'look'], size: { width: 440, height: 340 },
    options: [
      { key: 'clock', kind: 'choice', values: ['real', 'game'], initial: 'real' }, { key: 'rows', kind: 'number', min: 0, max: 20, initial: 6 },
      BACKGROUND,
    ],
  },
  { id: 'run', path: '/run', ...QUIET, needs: ['timer', 'run', 'look'], size: { width: 440, height: 480 }, options: [BACKGROUND] },
  { id: 'seed', path: '/seed', ...QUIET, needs: ['seed', 'look'], size: { width: 440, height: 340 }, options: [BACKGROUND] },
  {
    id: 'checks', path: '/checks', ...QUIET, needs: ['tracker', 'look'], size: { width: 440, height: 400 },
    options: [{ key: 'rows', kind: 'number', min: 0, max: 20, initial: 3 }, { key: 'areas', kind: 'switch', initial: true }, BACKGROUND],
  },
  {
    id: 'inventory', path: '/inventory', ...QUIET, needs: ['tracker'], size: { width: 420, height: 300 },
    options: [{ key: 'columns', kind: 'number', min: 0, max: 20, initial: 0 }, BACKGROUND],
  },
  { id: 'items', path: '/items', ...QUIET, needs: ['notices', 'look'], size: CARD, options: [ROWS, BACKGROUND] },
  { id: 'controls', path: '/controls', ...QUIET, needs: ['input', 'mapping', 'look'], size: { width: 480, height: 300 }, options: CONTROLS_OPTIONS },
  { id: 'music', path: '/music', ...QUIET, needs: ['music'], size: { width: 420, height: 90 }, options: [BACKGROUND] },
  { id: 'sound', path: '/sound', frames: false, sound: true, needs: [], size: { width: 16, height: 16 }, options: [] },
];

const SCENE_PATH_PREFIX = '/scene/';

const FEED_PATH_PREFIX = '/feed';

const SPRITES_PATH_PREFIX = '/sprites/';

const GLYPH_SHEET_PATH = '/glyphs.png';

const KEY_PARAM = 'key';

const PREVIEW_PARAM = 'preview';

export { FEED_PATH_PREFIX, GLYPH_SHEET_PATH, KEY_PARAM, PREVIEW_PARAM, SCENE_PATH_PREFIX, SPRITES_PATH_PREFIX, STREAM_ROUTES };
