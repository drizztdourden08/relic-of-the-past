/* @layer shared-hud @kind constants */
import type { HudClusterReveal } from '../types/hud-layout';

const REVEALS: readonly HudClusterReveal[] = ['always', 'on-change', 'never'];

const SCREEN_LOCKED = [
  'size', 'min', 'max', 'margin', 'scale', 'place', 'order', 'alignSelf', 'justifySelf', 'dimWhenEmpty',
] as const;

const STREAMER_LOCKED = SCREEN_LOCKED.filter((key) => key !== 'size');

const CREDIT_KEYS = ['itemId', 'name', 'author', 'license', 'semver'] as const;

const MAX_CREDIT_CHARS = 200;

const LAYOUT_KEYS = [
  'id', 'name', 'builtIn', 'basedOn', 'glyphPack', 'inGameplay', 'screen', 'notices', 'streamer', 'menu', 'quick', 'files',
  'palette', 'parts', 'credit',
] as const;

export { CREDIT_KEYS, LAYOUT_KEYS, MAX_CREDIT_CHARS, REVEALS, SCREEN_LOCKED, STREAMER_LOCKED };
