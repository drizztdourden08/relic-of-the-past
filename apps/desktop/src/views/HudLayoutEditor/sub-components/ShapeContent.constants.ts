/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { HudShapeKind } from '@rotp/hud';
import type {
  OutlineNumberField, ShapeColorKey, ShapeColors, ShapeLook, ShapeNumberField, ShapeOutline, ShapeOutlineStep,
} from './ShapeContent.type';

const SHAPE_LABELS: Readonly<Record<HudShapeKind, MessageKey>> = {
  heart: 'hud-editor:shape.heart',
  'magic-bar': 'hud-editor:shape.magic-bar',
};

const LOOK_LABELS: Readonly<Record<ShapeLook, MessageKey>> = {
  glossy: 'hud-editor:shape-look.glossy',
  flat: 'hud-editor:shape-look.flat',
};

const SHAPE_NUMBERS: readonly ShapeNumberField[] = [
  { key: 'fill', label: 'hud-editor:shape-content.label.fill', fallback: 1, min: 0, max: 1, step: 0.05 },
  { key: 'armor', label: 'hud-editor:shape-content.label.armor', fallback: 0, min: 0, max: 2, step: 1, shape: 'heart', look: 'glossy' },
  { key: 'bands', label: 'hud-editor:shape-content.label.bands', fallback: 1, min: 1, max: 2, step: 1, shape: 'magic-bar', look: 'glossy' },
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

const BASE_COLORS: Readonly<Record<HudShapeKind, ShapeColors>> = {
  heart: { fill: '#e0283c', empty: 'rgba(20, 4, 7, 0.45)', rim: '#140407' },
  'magic-bar': { fill: '#00d800', empty: 'rgba(16, 16, 16, 0.45)', rim: '#101010' },
};

const FIRST_STEP: ShapeOutlineStep = { from: 0, color: '#ffffff' };

const STEP_GAP = 25;

const NEW_OUTLINES: Readonly<Record<HudShapeKind, ShapeOutline>> = {
  heart: { width: 0.5, of: { from: 'data', expr: 'armor_percent' }, steps: [FIRST_STEP] },
  'magic-bar': { width: 0.5, steps: [FIRST_STEP] },
};

export {
  BASE_COLORS, FIRST_STEP, LOOK_LABELS, NEW_OUTLINES, OUTLINE_NUMBERS, SHAPE_COLOR_LABELS, SHAPE_LABELS, SHAPE_NUMBERS, STEP_GAP,
};
