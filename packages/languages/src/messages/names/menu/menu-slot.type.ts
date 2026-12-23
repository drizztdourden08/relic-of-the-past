/* @layer shared-game @kind types */
import type { PauseLabelKey } from '../../types';

type MenuSlotRef =
  | { table: 'items'; key: string }
  | { table: 'bottles'; content: number }
  | { table: 'labels'; key: PauseLabelKey };

export type { MenuSlotRef };
