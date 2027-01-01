/* @layer renderer-hud @kind types */
import type { PlacedNode } from '@rotp/hud';

interface FairyProps {
  rect: PlacedNode['rect'];
  pictures: { fairyUp: string; fairyDown: string };
  scale: number;
  paused: boolean;
}

interface Mote { x: number; y: number; vx: number; vy: number; life: number; }

export type { FairyProps, Mote };
