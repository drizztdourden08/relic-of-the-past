/* @layer bridge-wasm @kind logic */
import type { CoverField, DirtyBox } from './snow-field.type';

const touchField = (field: CoverField, { left, top, right, bottom }: DirtyBox): void => {
  const box = { left: Math.max(0, left), top: Math.max(0, top), right: Math.min(field.width, right), bottom: Math.min(field.height, bottom) }, { dirty } = field;
  if (box.left >= box.right || box.top >= box.bottom) return;
  field.dirty = dirty
    ? { left: Math.min(dirty.left, box.left), top: Math.min(dirty.top, box.top), right: Math.max(dirty.right, box.right), bottom: Math.max(dirty.bottom, box.bottom) }
    : box;
};

export { touchField };
