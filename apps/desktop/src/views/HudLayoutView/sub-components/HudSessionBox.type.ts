/* @layer renderer-hud @kind types */
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

interface HudSessionBoxProps {
  touchable: boolean;
  reacts?: boolean;
  fade?: CSSProperties;
  spills?: boolean;
  handlers?: HTMLAttributes<HTMLElement>;
  children: ReactNode;
}

export type { HudSessionBoxProps };
