/* @layer shared-game @kind types */
import type { CheckId, RegionId } from '@rotp/game-data';
import type { NumberField, PickField, RangeField, SwitchField, TicksField } from '../setting-pattern';

type GoalCondition = 'pieces' | 'crystals' | 'pendants' | 'bosses' | 'pedestal' | 'ganon';

type GoalEnd = 'at-once' | 'sage';

type BossWorld = 'all' | 'light' | 'dark';

type GoalFields = Record<never, never>;

type GoalCommon = {
  conditions: TicksField;
  fulfil: PickField;
  some: RangeField;
  needed: RangeField;
  hidden: RangeField;
  where: PickField;
  on_boss: SwitchField;
  per_dungeon: NumberField;
  crystals: RangeField;
  pendants: RangeField;
  bosses: RangeField;
  bosses_of: PickField;
  end: PickField;
  counter: SwitchField;
};

interface SeedGoal {
  conditions: readonly GoalCondition[];
  needs: number;
  pieces: number;
  crystals: number;
  pendants: number;
  bosses: number;
  bossWorld: BossWorld;
  end: GoalEnd;
  isCounted: boolean;
}

interface GoalPieces {
  hidden: number;
  staysHome: boolean;
  onBoss: boolean;
  perDungeon: number;
  seed: string;
}

interface GoalBoss {
  event: CheckId;
  prize: CheckId;
  region: RegionId;
  world: Exclude<BossWorld, 'all'>;
}

export type { BossWorld, GoalBoss, GoalCommon, GoalCondition, GoalEnd, GoalFields, GoalPieces, SeedGoal };
