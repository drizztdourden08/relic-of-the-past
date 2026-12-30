/* @layer shared-game-data @kind types */
type WindowGlowColor = 'warm' | 'sky' | 'drawing' | `#${string}`;

interface WindowGlow {
  color: WindowGlowColor;
  strength: number;
  rows: string[];
}

interface WindowTiles {
  cols: number;
  rows: number;
  tiles: string[];
  at: [x: number, y: number];
}

export type { WindowGlow, WindowGlowColor, WindowTiles };
