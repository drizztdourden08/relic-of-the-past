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

interface RoomFix {
  surround?: number[];
  keepsSurround?: boolean;
  inside?: [col: number, row: number, cols: number, rows: number][];
}

interface RoomSky {
  tint: string;
  beam: number;
  sky: number;
  door: number;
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
  places: Record<string, RoomBase>;
  rooms: Record<string, Partial<RoomBase> & RoomFix>;
}

export type { RoomBase, RoomDaylight, RoomFix, RoomSettings, RoomSky };
