/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { checkScopeOf } from './check-scope-of';

const WORLD_ITEM_SCOPE = checkScopeOf({
  key: 'include_world',
  lead: 'items',
  label: msg('randomizer-world:block.world-items'),
  help: msg('randomizer-world:desc.include_world_items'),
  leadLabel: msg('randomizer-world:option.include_world_items'),
  group: 'scope',
  groups: [
    {
      id: 'open-air',
      label: msg('randomizer-world:block.world-items.open-air'),
      checks: ['check-006', 'check-008', 'check-009', 'check-020', 'check-057', 'check-058', 'check-059', 'check-072', 'check-080'],
    },
    {
      id: 'indoors',
      label: msg('randomizer-world:block.world-items.indoors'),
      checks: ['check-043', 'check-044', 'check-045', 'check-046', 'check-047', 'check-054', 'check-055'],
    },
    { id: 'mountain', label: msg('randomizer-world:block.world-items.mountain'), checks: ['check-061', 'check-070', 'check-071', 'check-073'] },
    { id: 'dark-world', label: msg('randomizer-world:block.world-items.dark-world'), checks: ['check-076', 'check-079', 'check-272'] },
    { id: 'dungeons', label: msg('randomizer-world:block.world-items.dungeons'), checks: ['check-126', 'check-135', 'check-235'] },
  ],
});

export { WORLD_ITEM_SCOPE };
