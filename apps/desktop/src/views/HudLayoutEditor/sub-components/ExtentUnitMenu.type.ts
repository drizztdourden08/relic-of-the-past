/* @layer renderer-components @kind types */
import type { RefObject } from 'react';
import type { ExtentUnit } from '@app/hud-layout-editing/track-extents';

interface ExtentUnitMenuProps {
  anchorRef: RefObject<HTMLDivElement | null>;
  unit: ExtentUnit;
  onPick: (unit: ExtentUnit) => void;
  onClose: () => void;
}

export type { ExtentUnitMenuProps };
