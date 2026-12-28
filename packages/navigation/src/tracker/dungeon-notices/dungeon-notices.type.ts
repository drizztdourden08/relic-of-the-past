/* @layer bridge-wasm @kind types */
import type { CheckId, DungeonId, DungeonRule } from '@rotp/game-data';
import type { Placement } from '@rotp/randomizer';

interface DungeonLive {
  palaceIndex: number;
  smallKeys: number;
  roomId: number;
  doorBits: number;
}

interface DungeonSave {
  byteAt: (offset: number) => number;
  live: DungeonLive | null;
}

interface DungeonNoticeSource {
  save: DungeonSave | null;
  layout: Placement | null;
  placement: Placement | null;
  completed: ReadonlySet<CheckId>;
}

type DungeonNoticeRules = Readonly<Record<DungeonRule, (dungeonId: DungeonId, source: DungeonNoticeSource) => boolean>>;

interface SmallKeyDoorSide {
  room: number;
  door: number;
}

interface SmallKeyDoor {
  sides: readonly SmallKeyDoorSide[];
  bigKeySide?: SmallKeyDoorSide;
}

type PlayMoment = 'loading' | 'settled' | 'changing';

export type {
  DungeonLive, DungeonNoticeRules, DungeonNoticeSource, DungeonSave, PlayMoment, SmallKeyDoor, SmallKeyDoorSide,
};
