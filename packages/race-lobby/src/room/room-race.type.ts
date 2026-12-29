/* @layer packages @kind types */
interface RoomPlayer {
  slot: number;
  name: string;
  status: string;
  online: boolean | null;
  checked: number | null;
  total: number | null;
}

interface RoomRules {
  spoiler: boolean | null;
  release: boolean | null;
  collect: boolean | null;
}

type RoomPacket = { cmd: string } & Readonly<Record<string, unknown>>;

export type { RoomPacket, RoomPlayer, RoomRules };
