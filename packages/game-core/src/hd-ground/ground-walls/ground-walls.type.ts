/* @layer bridge-wasm @kind types */
import type { SurfaceDraft } from '../ground-surfaces';

interface WallDraft extends Pick<SurfaceDraft, 'width' | 'entries' | 'bytes' | 'from'> {
  knownRole: (at: number) => number;
}

interface RoomWallDraft extends Pick<SurfaceDraft, 'width' | 'entries' | 'bytes'> {
  walls: Uint8Array;
}

interface StoneShape {
  middle: readonly [x: number, y: number];
  slant: number;
  isLow: boolean;
  isCrown: boolean;
}

export type { RoomWallDraft, StoneShape, WallDraft };
