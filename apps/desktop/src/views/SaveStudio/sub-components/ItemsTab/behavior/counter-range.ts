/* @layer renderer-components @kind logic */
import type { SaveField } from '@rotp/game-core';
import { BYTE_MAX } from '../ItemsTab.constants';
import type { CounterRowProps } from '../ItemsTab.type';

const counterRange = ({ range }: SaveField, { unit = 1, min, max }: CounterRowProps): { min: number; max: number } => ({
  min: min ?? (range?.min ?? 0) / unit,
  max: max ?? (range?.max ?? BYTE_MAX) / unit,
});

export { counterRange };
