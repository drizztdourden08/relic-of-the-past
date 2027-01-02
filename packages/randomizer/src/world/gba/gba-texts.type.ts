/* @layer shared-game @kind types */
import type { GbaCommon } from './gba.type';

type GbaFieldText = Exclude<keyof GbaCommon, 'riddle_items'>;

type GbaTextKey =
  | 'help'
  | `${GbaFieldText}` | `${GbaFieldText}.help` | 'riddle_items' | 'riddle_items.help'
  | `technique.${'off' | 'pool' | 'riddles' | 'master' | 'start'}`
  | 'preset.cartridge' | 'preset.cartridge.help' | 'preset.quest' | 'preset.quest.help'
  | 'problem.technique';

export type { GbaTextKey };
