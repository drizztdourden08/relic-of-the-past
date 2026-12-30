/* @layer shared-types @kind types */
interface RoomBase {
  day: string;
  dayStrength: number;
  night: string;
  nightStrength: number;
  corners: number;
  lampsByDay: number;
  lamps: number;
  windows: number;
}

interface RoomSettings {
  places: Record<string, RoomBase>;
  rooms: Record<string, Partial<RoomBase>>;
}

export type { RoomBase, RoomSettings };
