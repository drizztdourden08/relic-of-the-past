/* @layer bridge-wasm @kind logic */
import type { SnowLand } from '../snow-land';
import { FIELD_CHANNELS } from './snow-field.constants';
import type { CoverField } from './snow-field.type';

const openField = ({ width, height }: SnowLand): CoverField => ({ width, height, data: new Float32Array(width * height * FIELD_CHANNELS), isNew: true, dirty: null });

const touchField = (field: CoverField, left: number, top: number, right: number, bottom: number): void => {
  const box = { left: Math.max(0, left), top: Math.max(0, top), right: Math.min(field.width, right), bottom: Math.min(field.height, bottom) }, { dirty } = field;
  if (box.left >= box.right || box.top >= box.bottom) return;
  field.dirty = dirty
    ? { left: Math.min(dirty.left, box.left), top: Math.min(dirty.top, box.top), right: Math.max(dirty.right, box.right), bottom: Math.max(dirty.bottom, box.bottom) }
    : box;
};

export { openField, touchField };
