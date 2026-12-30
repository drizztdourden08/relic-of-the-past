/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { checkScopeOf } from './check-scope-of';

const PEOPLE_SCOPE = checkScopeOf({
  key: 'include_npc',
  lead: 'checks',
  label: msg('randomizer-world:block.people'),
  help: msg('randomizer-world:desc.include_npc_checks'),
  leadLabel: msg('randomizer-world:option.include_npc_checks'),
  group: 'scope',
  groups: [
    {
      id: 'light-world',
      label: msg('randomizer-world:block.people.light-world'),
      checks: [
        'check-017', 'check-007', 'check-010', 'check-019', 'check-033', 'check-039', 'check-040', 'check-041', 'check-042', 'check-052',
        'check-056', 'check-060',
      ],
    },
    { id: 'dark-world', label: msg('randomizer-world:block.people.dark-world'), checks: ['check-077', 'check-078', 'check-088'] },
    {
      id: 'bosses',
      label: msg('randomizer-world:block.people.bosses'),
      checks: [
        'check-121', 'check-130', 'check-140', 'check-155', 'check-166', 'check-191', 'check-180', 'check-202', 'check-215', 'check-231',
      ],
    },
    { id: 'fairies', label: msg('randomizer-world:block.people.fairies'), checks: ['check-021', 'check-022', 'check-266', 'check-267'] },
    { id: 'village', label: msg('randomizer-world:block.people.village'), checks: ['check-268', 'check-269', 'check-270', 'check-271'] },
  ],
});

export { PEOPLE_SCOPE };
