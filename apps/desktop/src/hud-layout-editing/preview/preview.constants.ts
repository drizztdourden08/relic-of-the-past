/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { PreviewShape } from './preview.type';

const SNES_LINES = 224;
const MIN_PREVIEW_WIDTH = 358;
const MAX_PREVIEW_WIDTH = 796;
const FREE_SHAPE = 'free';

const PREVIEW_SHAPES: readonly PreviewShape[] = [
  { id: '16:9', view: { w: 398, h: SNES_LINES } },
  { id: '16:10', view: { w: MIN_PREVIEW_WIDTH, h: SNES_LINES } },
  { id: '21:9', view: { w: 523, h: SNES_LINES } },
  { id: '32:9', view: { w: MAX_PREVIEW_WIDTH, h: SNES_LINES } },
];

const MAIL_LABELS: readonly MessageKey[] = [
  'game-labels:sprite.name.hud-green-mail',
  'game-labels:sprite.name.hud-blue-mail',
  'game-labels:sprite.name.hud-red-mail',
];

const NO_VALUES: Readonly<Record<string, number>> = {};

const MAX_EXTRA_ARMOR = 100;
const EXTRA_ARMOR_STEP = 5;
const WIDTH_STEP = 1;
const WIDTH_STRIDE = 8;

export {
  EXTRA_ARMOR_STEP, FREE_SHAPE, MAIL_LABELS, MAX_EXTRA_ARMOR, MAX_PREVIEW_WIDTH, MIN_PREVIEW_WIDTH, NO_VALUES, PREVIEW_SHAPES,
  SNES_LINES, WIDTH_STEP, WIDTH_STRIDE,
};
