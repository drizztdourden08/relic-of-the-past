/* @layer renderer-hud @kind types */
import type { CSSProperties, ReactNode } from 'react';

interface HudSessionBoxProps {
  touchable: boolean;
  fade?: CSSProperties;
  children: ReactNode;
}

export type { HudSessionBoxProps };
