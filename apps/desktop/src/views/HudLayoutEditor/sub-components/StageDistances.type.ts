/* @layer renderer-components @kind types */
import type { PlacedNode, Size } from '@rotp/hud';

interface StageDistancesProps {
  placed: readonly PlacedNode[];
  selectedId: string | null;
  view: Size;
  scale: number;
}

export type { StageDistancesProps };
