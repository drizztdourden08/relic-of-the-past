/* @layer shared-types @kind types */
interface RoomBase {
  day: string;
  dayStrength: number;
  night: string;
  nightStrength: number;
  nightAlone: number;
  corners: number;
  lampsByDay: number;
  lamps: number;
  windows: number;
}

interface LaidTiles {
  left: number;
  top: number;
  words: number[][];
}

interface RoomFix {
  surround?: number[];
  keepsSurround?: boolean;
  inside?: [col: number, row: number, cols: number, rows: number][];
}

interface AddedLamp extends LaidTiles {
  room: string;
  kind: string;
  x: number;
  y: number;
}

interface RoomSky {
  tint: string;
  beam: number;
  sky: number;
  soft: number;
  pane: [red: number, green: number, blue: number];
}

interface RoomDaylight {
  sun: RoomSky;
  rain: RoomSky;
  moon: RoomSky & { inRain: number };
  rise: number;
}

interface RoomSettings {
  daylight: RoomDaylight | null;
  showsAdded: boolean;
  added: AddedLamp[];
  places: Record<string, RoomBase>;
  rooms: Record<string, Partial<RoomBase> & RoomFix>;
}

export type { AddedLamp, LaidTiles, RoomBase, RoomDaylight, RoomFix, RoomSettings, RoomSky };
