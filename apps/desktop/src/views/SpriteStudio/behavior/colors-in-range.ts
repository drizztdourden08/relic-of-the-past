/* @layer renderer-components @kind logic */
import type { StudioEntry, StudioPack, StudioReplacement } from '../SpriteStudio.type';
import { colorSpan } from './color-span';
import { paletteOfCell } from './palette-of-cell';

const replacementInRange = (replacement: StudioReplacement, entries: readonly StudioEntry[]): boolean => {
  const target = entries.find((entry) => entry.id === replacement.target)?.target;
  if (!target) return false;
  const paletteOf = paletteOfCell(target);
  return Object.entries(replacement.cells).every(([cell, pixels]) => {
    const { first, count } = colorSpan(target, paletteOf(cell));
    return pixels.every((value) => value === 0 || (value >= first && value < first + count));
  });
};

const colorsInRange = (pack: StudioPack, entries: readonly StudioEntry[]): boolean =>
  pack.replacements.every((replacement) => replacementInRange(replacement, entries));

export { colorsInRange };
