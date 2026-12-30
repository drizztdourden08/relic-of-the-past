/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfPlace, settingOfValues } from '../setting-pattern';
import { HARM_BLOCK } from './blocks/harm-block.constants';
import { HEALTH_BLOCK } from './blocks/health-block.constants';
import { ENEMY_GROUPS, MAIL_WAY, ORIGINAL_PERCENT, PERCENT_STEP } from './enemy-groups.constants';
import { heartRoomOf } from './heart-room-of';
import { heartsAskedOf } from './hearts-asked-of';
import { mailSharesOf } from './mail-shares-of';
import type { BlockSetting } from '../setting-pattern';
import type { PartialOptionValues } from '../options.type';
import type { EnemyGroupId, EnemyNumbers, GroupPercents, PercentFields } from './enemy-numbers.type';

const percentsOf = (seed: string, setting: BlockSetting<PercentFields>): GroupPercents => {
  const drawn = (id: EnemyGroupId): number =>
    drawRange(createRng(`${seed}:${id}`), settingOfPlace(setting, id).percent, PERCENT_STEP);
  return { small: drawn('small'), soldiers: drawn('soldiers'), large: drawn('large'), bosses: drawn('bosses') };
};

const isOriginal = (percents: GroupPercents): boolean =>
  ENEMY_GROUPS.every(({ id }) => percents[id] === ORIGINAL_PERCENT);

const enemyNumbersOfSeed = (seed: string, values: PartialOptionValues): EnemyNumbers | undefined => {
  const harmSetting = settingOfValues(HARM_BLOCK, values);
  const { mail, limited, most } = harmSetting.common;
  const health = percentsOf(`${seed}:enemy-health`, settingOfValues(HEALTH_BLOCK, values));
  const harm = percentsOf(`${seed}:enemy-damage`, harmSetting);
  if (isOriginal(health) && isOriginal(harm) && mail === MAIL_WAY.original && !limited) return undefined;
  return {
    health,
    harm,
    ...(mail === MAIL_WAY.original ? {} : { mail: mailSharesOf(seed, mail) }),
    ...(limited ? { mostHearts: most } : {}),
    hearts: heartsAskedOf(harm, limited ? most : undefined, heartRoomOf(values)),
  };
};

export { enemyNumbersOfSeed };
