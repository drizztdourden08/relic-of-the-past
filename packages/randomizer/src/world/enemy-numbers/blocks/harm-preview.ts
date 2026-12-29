/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { MAIL_WAY, ORIGINAL_PERCENT } from '../enemy-groups.constants';
import { mostPercentOf } from '../most-percent-of';
import { percentLines } from './percent-lines';
import type { BlockSetting } from '../../setting-pattern';
import type { HarmCommon, PercentFields } from '../enemy-numbers.type';

const harmPreview = (setting: BlockSetting): readonly Text[] => {
  const { mail, limited, most } = (setting as BlockSetting<PercentFields, HarmCommon>).common;
  return [
    ...percentLines(setting),
    ...(mail === MAIL_WAY.original ? [] : [msg('randomizer-world:block.enemy-damage.mail.preview', { mail })]),
    ...(limited ? [msg('randomizer-world:block.enemy-damage.most.preview', { most })] : []),
    ...(mostPercentOf(setting) > ORIGINAL_PERCENT ? [msg('randomizer-world:block.enemy-damage.logic')] : []),
  ];
};

export { harmPreview };
