/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { namedText } from '../options/named-text';
import { ENEMY_KINDS } from './enemy-kinds.constants';
import type { SettingChoice, SettingShares } from '../setting-pattern';
import type { EnemyShareGroup } from './enemy-shuffle.type';

const ENEMY_WAY = { original: 'original', fit: 'fit' } as const;

const ROOM_WAY = { each: 'each', one: 'one' } as const;

const ENEMY_CHOICES: readonly SettingChoice[] = ENEMY_KINDS.map(({ id, name }) => ({
  value: id, get label() { return namedText(`record-sprites:target-${id}.name`, name); },
}));

const EVERY_KIND: readonly string[] = ENEMY_KINDS.map(({ id }) => id);

const GROUP_CHOICES: readonly (SettingChoice & { value: EnemyShareGroup })[] = [
  { value: 'small', label: msg('randomizer-world:block.enemy-group.small') },
  { value: 'flying', label: msg('randomizer-world:block.enemies.flying') },
  { value: 'soldiers', label: msg('randomizer-world:block.enemy-group.soldiers') },
  { value: 'large', label: msg('randomizer-world:block.enemy-group.large') },
];

const START_OFTEN: SettingShares = { small: 45, flying: 15, soldiers: 20, large: 20 };

const SHARE_STEP = 5;

const MOST_HEALTH_ADDED = 8;

const MOST_LARGE = 4;

const HUNDRED = 100;

export { ENEMY_CHOICES, ENEMY_WAY, EVERY_KIND, GROUP_CHOICES, HUNDRED, MOST_HEALTH_ADDED, MOST_LARGE, ROOM_WAY, SHARE_STEP, START_OFTEN };
