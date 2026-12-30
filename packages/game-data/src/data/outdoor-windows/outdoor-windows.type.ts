/* @layer shared-game-data @kind types */
import type { WindowGlow, WindowTiles } from './window-glow.type';

interface OutdoorWindowDrawing extends WindowTiles {
  id: string;
  name: string;
  width: number;
  height: number;
  faces: 'south' | 'up';
  glow: WindowGlow[];
}

type OutdoorWindowRow = [window: number, left: number, top: number, turn: number];

interface OutdoorWindowFile {
  version: number;
  windows: OutdoorWindowDrawing[];
  areas: Record<string, OutdoorWindowRow[] | undefined>;
}

interface OutdoorWindow {
  drawing: OutdoorWindowDrawing;
  left: number;
  top: number;
  isMirrored: boolean;
  isFlipped: boolean;
}

export type { OutdoorWindow, OutdoorWindowDrawing, OutdoorWindowFile };
