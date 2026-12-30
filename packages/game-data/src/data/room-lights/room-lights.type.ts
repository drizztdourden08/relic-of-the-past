/* @layer shared-game-data @kind types */
import type { WindowGlow, WindowTiles } from '../outdoor-windows';

type RoomLightKind =
  | 'wall-lamp' | 'torch' | 'brazier' | 'bowl' | 'shell' | 'eyes' | 'window' | 'opening' | 'daylight' | 'door' | 'furnace' | 'lava'
  | 'crystal' | 'star' | 'hearth';

type RoomLightWay = 'south' | 'north' | 'east' | 'west' | 'up';

type RoomWall = 'back' | 'front' | 'left' | 'right' | 'back-left' | 'back-right';

type RoomPlace = 'house' | 'shop' | 'castle' | 'dungeon' | 'cave' | 'special';

interface RoomLightDrawing extends Partial<WindowTiles> {
  id: string;
  kind: RoomLightKind;
  width: number;
  height: number;
  center: [x: number, y: number];
  above: number;
  glow: WindowGlow[];
  isOpen?: boolean;
  isSlanted?: boolean;
}

type RoomLightRow = [drawing: number, x: number, y: number, faces: RoomLightWay, turn: number, isLower: number];

interface RoomPaintedLight {
  layer: 0 | 1;
  cells: [col: number, row: number, plainWord: number][];
}

interface RoomLightEntry {
  place: RoomPlace;
  isDark?: boolean;
  painted?: RoomPaintedLight;
  lights: RoomLightRow[];
}

interface RoomLightFile {
  version: number;
  drawings: RoomLightDrawing[];
  rooms: Record<string, RoomLightEntry | undefined>;
}

interface RoomLight {
  kind: RoomLightKind;
  drawing: RoomLightDrawing;
  x: number;
  y: number;
  left: number;
  top: number;
  height: number;
  faces: RoomLightWay;
  wall: RoomWall | null;
  floor: 'upper' | 'lower';
  isMirrored: boolean;
  isFlipped: boolean;
}

interface RoomLights {
  place: RoomPlace;
  isDark: boolean;
  painted: RoomPaintedLight | null;
  lights: RoomLight[];
}

export type {
  RoomLight, RoomLightDrawing, RoomLightFile, RoomLightKind, RoomLightRow, RoomLights, RoomLightWay, RoomPaintedLight, RoomPlace, RoomWall,
};
