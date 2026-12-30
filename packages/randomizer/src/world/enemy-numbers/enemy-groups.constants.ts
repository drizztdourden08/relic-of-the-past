/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { SHARED_PLACE } from '../setting-pattern';
import type { SettingPlace } from '../setting-pattern';
import type { EnemyGroupId } from './enemy-numbers.type';

const ENEMY_GROUPS: readonly (SettingPlace & { id: EnemyGroupId })[] = [
  { id: 'small', label: msg('randomizer-world:block.enemy-group.small') },
  { id: 'soldiers', label: msg('randomizer-world:block.enemy-group.soldiers') },
  { id: 'large', label: msg('randomizer-world:block.enemy-group.large') },
  { id: 'bosses', label: msg('randomizer-world:block.enemy-group.bosses') },
];

const ALL_ENEMIES: SettingPlace = { id: SHARED_PLACE.id, label: msg('randomizer-world:block.enemy-group.all') };

const ORIGINAL_PERCENT = 100;

const PERCENT_STEP = 5;

const MAIL_WAY = { original: 'original', nothing: 'nothing', bySeed: 'by-seed' } as const;

const MAIL_SHARES = [20, 100] as const;

export { ALL_ENEMIES, ENEMY_GROUPS, MAIL_SHARES, MAIL_WAY, ORIGINAL_PERCENT, PERCENT_STEP };
