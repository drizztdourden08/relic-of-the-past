/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { DungeonId } from '@rotp/game-data';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import { checkScopeOf } from './check-scope-of';
import { keyDropsOfDungeon } from './key-drops-of-dungeon';

const KEY_DROP_DUNGEONS: readonly (readonly [string, DungeonId])[] = [
  ['hyrule-castle', 'dungeon-001'],
  ['castle-tower', 'dungeon-002'],
  ['eastern-palace', 'dungeon-003'],
  ['desert-palace', 'dungeon-004'],
  ['swamp-palace', 'dungeon-007'],
  ['skull-woods', 'dungeon-008'],
  ['thieves-town', 'dungeon-009'],
  ['ice-palace', 'dungeon-010'],
  ['misery-mire', 'dungeon-011'],
  ['turtle-rock', 'dungeon-012'],
  ['ganons-tower', 'dungeon-013'],
];

const KEY_DROP_SCOPE = checkScopeOf({
  key: 'key_drop',
  lead: 'shuffle',
  label: msg('randomizer-world:block.key-drops'),
  help: msg('randomizer-world:desc.key_drop_shuffle'),
  leadLabel: msg('randomizer-world:option.key_drop_shuffle'),
  group: 'dungeon-items',
  groups: KEY_DROP_DUNGEONS.map(([id, dungeon]) => ({
    id, checks: keyDropsOfDungeon(dungeon), get label() { return dungeonNameText(dungeon); },
  })),
});

export { KEY_DROP_SCOPE };
