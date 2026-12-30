/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingPreset } from '../setting-pattern';

const GOAL_PRESETS: readonly SettingPreset[] = [
  { id: 'ganon', label: msg('randomizer-world:block.goal.ganon'), help: msg('randomizer-world:block.goal.preset.ganon.help') },
  {
    id: 'hunt', label: msg('randomizer-world:block.goal.preset.hunt'), help: msg('randomizer-world:block.goal.preset.hunt.help'),
    common: { conditions: ['pieces'] },
  },
  {
    id: 'hunt-ganon', label: msg('randomizer-world:block.goal.preset.hunt-ganon'), help: msg('randomizer-world:block.goal.preset.hunt-ganon.help'),
    common: { conditions: ['pieces', 'ganon'] },
  },
  {
    id: 'pedestal', label: msg('randomizer-world:block.goal.pedestal'), help: msg('randomizer-world:block.goal.preset.pedestal.help'),
    common: { conditions: ['pedestal'] },
  },
  {
    id: 'bosses', label: msg('randomizer-world:block.goal.preset.bosses'), help: msg('randomizer-world:block.goal.preset.bosses.help'),
    common: { conditions: ['bosses'] },
  },
  {
    id: 'your-way', label: msg('randomizer-world:block.goal.preset.your-way'), help: msg('randomizer-world:block.goal.preset.your-way.help'),
    common: { conditions: ['pieces', 'crystals', 'bosses', 'pedestal', 'ganon'], fulfil: 'some', needed: [15, 25], hidden: [30, 40], bosses: [8, 8] },
  },
];

export { GOAL_PRESETS };
