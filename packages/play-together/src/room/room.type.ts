/* @layer shared-together @kind types */
import type { ProgressGame, ShareChoices } from '../progress/progress.type';

interface RoomRules extends ShareChoices {
  id: string;
}

interface RoomEars {
  heard: (entry: unknown) => void;
  caughtUp: () => void;
}

interface RoomList {
  append: (entry: unknown) => void;
  listen: (ears: RoomEars) => void;
}

interface RoomMemory {
  read: (room: string) => Uint8Array | null;
  write: (room: string, block: Uint8Array) => void;
}

interface RoomSetup {
  me: string;
  game: ProgressGame;
  list: RoomList;
  rules: () => RoomRules;
  memory: RoomMemory;
  onRules: (rules: RoomRules) => void;
  onFound: (by: string, items: readonly number[]) => void;
}

export type { RoomList, RoomMemory, RoomRules, RoomSetup };
