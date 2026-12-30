/* @layer shared-game-data @kind types */
interface DoorKind {
  id: string;
  color: `#${string}`;
  strength: number;
  reach: number;
  thin?: boolean;
  holes?: [red: number, green: number, blue: number][];
}

type OutdoorDoorRow = [kind: number, left: number, top: number, wayWidth?: number, wayLength?: number];

interface DoorWay {
  width: number;
  length: number;
}

interface OutdoorDoorFile {
  version: number;
  kinds: DoorKind[];
  areas: Record<string, OutdoorDoorRow[] | undefined>;
}

interface OutdoorDoor {
  kind: DoorKind;
  left: number;
  top: number;
  way: DoorWay | null;
}

export type { DoorKind, DoorWay, OutdoorDoor, OutdoorDoorFile };
