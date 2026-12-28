/* @layer shared-game @kind logic */
import { ROW_COLORS } from './sprite-target-cells.constants';
import type { TargetPalette } from './types';

const paletteSpan = ({ source, more }: TargetPalette): { first: number; count: number } =>
  (more ? { first: 1, count: ROW_COLORS } : { first: source.at, count: source.count });

export { paletteSpan };
