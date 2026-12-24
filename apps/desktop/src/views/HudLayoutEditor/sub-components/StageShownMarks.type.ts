/* @layer renderer-components @kind types */
import type { PlacedNode } from '@rotp/hud';

interface StageShownMarksProps {
  entries: readonly PlacedNode[];
  scale: number;
}

interface StageShownMarkProps extends Pick<PlacedNode, 'rect'> {
  scale: number;
  label: string | undefined;
}

export type { StageShownMarkProps, StageShownMarksProps };
