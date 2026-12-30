/* @layer shared-game @kind types */
import type { ActorId, DungeonId } from '@rotp/game-data';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { PickField, SettingFields, SettingPlace, TicksField } from '../setting-pattern';

type BossId =
  | 'armos' | 'lanmolas' | 'moldorm' | 'helmasaur' | 'arrghus' | 'mothula' | 'blind' | 'kholdstare' | 'vitreous' | 'trinexx';

type ArenaId =
  | 'eastern-palace' | 'desert-palace' | 'tower-of-hera' | 'palace-of-darkness' | 'swamp-palace' | 'skull-woods'
  | 'thieves-town' | 'ice-palace' | 'misery-mire' | 'turtle-rock' | 'tower-first' | 'tower-second' | 'tower-third'
  | 'palace-arrghus' | 'palace-mothula' | 'palace-blind' | 'palace-helmasaur';

type ArenaFloor = 'square' | 'round' | 'moving' | 'palace';

type RefusalReason = 'small' | 'floor' | 'layer';

interface ArenaBoss {
  id: BossId;
  actor: ActorId;
  label: Text;
}

interface BossArena extends SettingPlace {
  id: ArenaId;
  dungeon?: DungeonId;
  usual: BossId;
  floor: ArenaFloor;
}

type SeedArenas = Readonly<Partial<Record<ArenaId, BossId>>>;

interface ArenaFields extends SettingFields {
  boss: PickField;
}

interface ArenaCommon extends SettingFields {
  joins: TicksField;
  often: PickField;
}

export type { ArenaBoss, ArenaCommon, ArenaFields, ArenaFloor, ArenaId, BossArena, BossId, RefusalReason, SeedArenas };
