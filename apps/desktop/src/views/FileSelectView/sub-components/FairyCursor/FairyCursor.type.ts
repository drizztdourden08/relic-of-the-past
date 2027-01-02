/* @layer renderer-hud @kind types */
import type { PlacedNode } from '@rotp/hud';

interface FairyProps {
  rect: PlacedNode['rect'];
  pictures: { fairyUp: string; fairyDown: string };
  scale: number;
  paused: boolean;
}

interface FairyFoot { x: number; y: number; colors: readonly string[] }
interface FairyFrame { image: HTMLImageElement; foot: FairyFoot | null }
interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  duration: number;
  radius: number;
  phase: number;
  twinkle: boolean;
  color: string;
}

export type { FairyFoot, FairyFrame, FairyProps, Mote };
