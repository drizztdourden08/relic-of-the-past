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

interface AddedLamp {
  room: string;
  kind: string;
  x: number;
  y: number;
  left: number;
  top: number;
  words: number[][];
}

interface RoomSettings {
  showsAdded: boolean;
  added: AddedLamp[];
  places: Record<string, RoomBase>;
  rooms: Record<string, Partial<RoomBase>>;
}

export type { AddedLamp, RoomBase, RoomSettings };
