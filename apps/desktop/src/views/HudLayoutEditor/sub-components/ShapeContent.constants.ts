/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { HudShapeKind, HudShapePictures } from '@rotp/hud';
import type {
  OutlineNumberField, ShapeColorKey, ShapeColors, ShapeLook, ShapeNumberField, ShapeOutline, ShapeOutlineStep,
} from './ShapeContent.type';

const LOOK_LABELS: Readonly<Record<ShapeLook, MessageKey>> = {
  glossy: 'hud-editor:shape-look.glossy',
  flat: 'hud-editor:shape-look.flat',
  picture: 'hud-editor:shape-look.picture',
};

const NO_LOOK = { outline: undefined, colors: undefined, pictures: undefined } as const;

const FIRST_PICTURES: HudShapePictures = { full: 'art/majora/heart', empty: 'art/majora/heart-empty' };

const SHAPE_NUMBERS: readonly ShapeNumberField[] = [
  { key: 'fill', label: 'hud-editor:shape-content.label.fill', fallback: 1, min: 0, max: 1, step: 0.05 },
  {
    key: 'armor', label: 'hud-editor:shape-content.label.armor', fallback: 0, min: 0, max: 2, step: 1,
    shape: 'heart', look: 'glossy',
  },
  {
    key: 'bands', label: 'hud-editor:shape-content.label.bands', fallback: 1, min: 1, max: 2, step: 1,
    shape: 'magic-bar', look: 'glossy',
  },
];

const OUTLINE_NUMBERS: readonly OutlineNumberField[] = [
  { key: 'width', label: 'hud-editor:shape-outline.width', fallback: 0.5, min: 0, max: 4, step: 0.05 },
  { key: 'rimWidth', label: 'hud-editor:shape-outline.rim-width', fallback: 1, min: 0, max: 4, step: 0.05 },
  { key: 'of', label: 'hud-editor:shape-outline.of', fallback: 0, min: 0, max: 100, step: 1 },
];

const SHAPE_COLOR_LABELS: Readonly<Record<ShapeColorKey, MessageKey>> = {
  fill: 'hud-editor:shape-color.fill',
  empty: 'hud-editor:shape-color.empty',
  rim: 'hud-editor:shape-color.rim',
};

const HEART_FILL = '#e0283c';
const HEART_EMPTY = 'rgba(20, 4, 7, 0.45)';
const HEART_RIM = '#140407';
const MAGIC_FILL = '#00d800';
const MAGIC_EMPTY = 'rgba(16, 16, 16, 0.45)';
const MAGIC_RIM = '#101010';
const FIRST_STEP_COLOR = '#ffffff';

const BASE_COLORS: Readonly<Record<HudShapeKind, ShapeColors>> = {
  heart: { fill: HEART_FILL, empty: HEART_EMPTY, rim: HEART_RIM },
  'magic-bar': { fill: MAGIC_FILL, empty: MAGIC_EMPTY, rim: MAGIC_RIM },
};

const FIRST_STEP: ShapeOutlineStep = { from: 0, color: FIRST_STEP_COLOR };

const STEP_GAP = 25;

const NEW_OUTLINES: Readonly<Record<HudShapeKind, ShapeOutline>> = {
  heart: { width: 0.5, of: { from: 'data', expr: 'armor_percent' }, steps: [FIRST_STEP] },
  'magic-bar': { width: 0.5, steps: [FIRST_STEP] },
};

export {
  BASE_COLORS, FIRST_PICTURES, FIRST_STEP, LOOK_LABELS, NEW_OUTLINES, NO_LOOK, OUTLINE_NUMBERS, SHAPE_COLOR_LABELS,
  SHAPE_NUMBERS, STEP_GAP,
};
