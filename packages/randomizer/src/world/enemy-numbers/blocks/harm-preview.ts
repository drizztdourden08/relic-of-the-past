/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { STARTING_HEARTS } from '../../difficulty/difficulty';
import { MAIL_WAY } from '../enemy-groups.constants';
import { heartsAskedOf } from '../hearts-asked-of';
import { MOST_HEART_ROOM } from '../hearts-asked.constants';
import { highestPercentsOf } from '../highest-percents-of';
import { percentLines } from './percent-lines';
import type { BlockSetting } from '../../setting-pattern';
import type { HarmCommon, PercentFields } from '../enemy-numbers.type';

const harmPreview = (setting: BlockSetting): readonly Text[] => {
  const { mail, limited, most } = (setting as BlockSetting<PercentFields, HarmCommon>).common;
  const { light, dark, bosses } = heartsAskedOf(highestPercentsOf(setting), limited ? most : undefined, MOST_HEART_ROOM);
  const hearts = Math.max(light, dark, bosses);
  return [
    ...percentLines(setting),
    ...(mail === MAIL_WAY.original ? [] : [msg('randomizer-world:block.enemy-damage.mail.preview', { mail })]),
    ...(limited ? [msg('randomizer-world:block.enemy-damage.most.preview', { most })] : []),
    ...(hearts > STARTING_HEARTS ? [msg('randomizer-world:block.enemy-damage.logic', { hearts })] : []),
  ];
};

export { harmPreview };
