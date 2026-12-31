/* @layer shared-game @kind types */
import type { NumberField, PickField, SwitchField } from '../setting-pattern';

type GbaFields = Record<never, never>;

type GbaCommon = {
  technique: PickField;
  riddles: SwitchField;
  riddle_items: NumberField;
  bee_shop: SwitchField;
  hammer_rocks: SwitchField;
  mimic_eyegores: SwitchField;
  ice_puzzle: SwitchField;
  hidden_room_closed: SwitchField;
  palace_heroes: SwitchField;
};

type GbaTechnique = 'pool' | 'riddles' | 'master' | 'start';

interface SeedGba {
  technique?: GbaTechnique;
  riddles?: readonly number[];
  beeShop?: boolean;
  hammerRocks?: boolean;
  mimicEyegores?: boolean;
  icePuzzle?: boolean;
  hiddenRoomClosed?: boolean;
  palaceHeroes?: boolean;
}

export type { GbaCommon, GbaFields, GbaTechnique, SeedGba };
