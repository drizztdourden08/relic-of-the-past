/* @layer renderer-hud @kind types */
import type { CSSProperties, MouseEvent } from 'react';

interface PointerProps {
  onClick?: () => void;
  onMouseMove?: (event: MouseEvent) => void;
  style: CSSProperties;
}

export type { PointerProps };
