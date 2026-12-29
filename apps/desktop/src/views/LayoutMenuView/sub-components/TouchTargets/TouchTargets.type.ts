/* @layer renderer-hud @kind types */
import type { ReactNode } from 'react';
import type { HudTouchSpot } from '@rotp/hud';

interface TouchTargetsProps {
  spots: readonly HudTouchSpot[];
  scale: number;
  children: ReactNode;
}

export type { TouchTargetsProps };
