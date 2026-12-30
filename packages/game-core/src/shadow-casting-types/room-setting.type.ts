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
  isLayerLight?: boolean;
}

interface AddedLamp {
  room: string;
  kind: string;
  x: number;
  y: number;
  left: number;
  top: number;
  words: number[][];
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
  lean: number;
  moonLean: number;
  steep: number;
  steepLow: number;
}

interface RoomSettings {
  daylight: RoomDaylight | null;
  showsAdded: boolean;
  added: AddedLamp[];
  places: Record<string, RoomBase>;
  rooms: Record<string, Partial<RoomBase>>;
}

export type { AddedLamp, RoomBase, RoomDaylight, RoomSettings, RoomSky };
