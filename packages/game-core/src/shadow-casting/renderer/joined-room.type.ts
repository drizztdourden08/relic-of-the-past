/* @layer bridge-wasm @kind types */
import type { Box } from '../gl-passes';
import type { Rect } from '../joined-land';
import type { RoomLook } from './renderer.type';

interface JoinedRoom {
  look: RoomLook;
  rect: Rect;
  lift: number;
}

interface RoomRun {
  isJoined?: boolean;
  look: RoomLook;
  lift: number;
  isFirst: boolean;
  scissor?: Box;
}

export type { JoinedRoom, RoomRun };
