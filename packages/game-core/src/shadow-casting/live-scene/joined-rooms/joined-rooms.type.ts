/* @layer bridge-wasm @kind types */
import type { FireSpot } from '../../../real-fire';
import type { CoreRoom } from '../../core-frame';
import type { LightScene } from '../../height-scene';
import type { Rect } from '../../joined-land';
import type { MixedLights } from '../../moving-lights';
import type { LightFrame } from '../../renderer';
import type { LiveFrame, RoomState } from '../live-scene.type';

interface SeenRoom {
  room: CoreRoom;
  home: readonly [x: number, y: number];
  part: Rect;
  shareAt: (x: number, y: number) => number;
  isPlayed: boolean;
  isInWay: boolean;
}

interface RoomKeeper {
  state: RoomState;
  build: (frame: LiveFrame, room: CoreRoom) => void;
  shown: { from: readonly FireSpot[] | null; mark: string; fires: readonly FireSpot[] };
  isPlayed: boolean;
  opened: { from: LightScene | null; mark: string; scene: LightScene | null };
}

interface DoorLane {
  edge: number;
  depth: number;
  sign: number;
  vertical: boolean;
  stride: number;
  shutter: boolean;
  floor: number;
}

interface RoomWay {
  vertical: boolean;
  behind: readonly number[];
  shutterCells: readonly number[];
  cells: readonly number[];
  before: readonly number[];
}

interface KeptRoom {
  seen: SeenRoom;
  keeper: RoomKeeper;
}

interface LitRoom extends KeptRoom {
  lampShare: number;
  daylight: number;
}

interface RoomsWish {
  hour: number;
  mixed: MixedLights;
  strength: number;
}

interface JoinedRooms {
  isReady: (index: number) => boolean;
  follow: (frame: LiveFrame, room: CoreRoom, passed: number) => void;
  frame: (frame: LiveFrame, wish: RoomsWish) => LightFrame | null;
  leave: () => void;
  rest: () => void;
}

interface RoomsNow {
  rooms: readonly KeptRoom[];
  window: Rect | null;
  wished: Rect | null;
  scene: LightScene | null;
  mark: string;
  laid: readonly LightScene[];
}

export type { DoorLane, JoinedRooms, KeptRoom, LitRoom, RoomKeeper, RoomsNow, RoomWay, SeenRoom };
