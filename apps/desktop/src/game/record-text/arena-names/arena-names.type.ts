/* @layer renderer-app @kind types */
import type { DungeonId } from '@rotp/game-data';
import type { BossArena } from '@rotp/randomizer';

type ArenaId = BossArena['id'];

type ArenaNameForm = 'room' | 'place' | 'beaten' | 'pedestal';

interface ArenaName {
  arena: ArenaId;
  form: ArenaNameForm;
}

interface ArenaRoom {
  room: number;
  quarters: number;
  place: DungeonId;
  order?: number;
}

export type { ArenaId, ArenaName, ArenaNameForm, ArenaRoom };
