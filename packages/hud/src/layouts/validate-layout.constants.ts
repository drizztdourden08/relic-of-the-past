/* @layer shared-hud @kind constants */
import type { HudClusterReveal } from '../types/hud-layout';

const REVEALS: readonly HudClusterReveal[] = ['always', 'on-change', 'never'];

const SCREEN_LOCKED = [
  'size', 'min', 'max', 'margin', 'scale', 'place', 'order', 'alignSelf', 'justifySelf', 'dimWhenEmpty',
] as const;

const STREAMER_LOCKED = SCREEN_LOCKED.filter((key) => key !== 'size');

const LAYOUT_KEYS = [
  'id', 'name', 'builtIn', 'basedOn', 'glyphPack', 'inGameplay', 'screen', 'notices', 'streamer', 'menu', 'quick',
  'palette', 'parts',
] as const;

export { LAYOUT_KEYS, REVEALS, SCREEN_LOCKED, STREAMER_LOCKED };
