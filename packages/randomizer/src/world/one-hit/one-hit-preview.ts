/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { isOneHitPlace } from './is-one-hit-place';
import type { BlockSetting, SettingFields, SettingRange } from '../setting-pattern';
import type { OneHitFields } from './one-hit.type';

const spanOf = ([from, to]: SettingRange): string => (from === to ? String(from) : `${from}-${to}`);

const oneHitPreview = (setting: BlockSetting): readonly Text[] => {
  const { where, minutes, fairy, fall } = (setting as BlockSetting<SettingFields, OneHitFields>).common;
  if (!isOneHitPlace(where)) return [msg('randomizer-world:block.one-hit.preview.none')];
  return [
    msg('randomizer-world:block.one-hit.preview.where', { where }),
    minutes[1] === 0 ? msg('randomizer-world:block.one-hit.preview.at-once') : msg('randomizer-world:block.one-hit.preview.minutes', { minutes: spanOf(minutes) }),
    msg('randomizer-world:block.one-hit.preview.fairy', { fairy: fairy ? 'yes' : 'no' }),
    msg('randomizer-world:block.one-hit.preview.fall', { fall: fall ? 'yes' : 'no' }),
    ...(where === 'bosses' ? [] : [msg('randomizer-world:block.one-hit.preview.logic')]),
  ];
};

export { oneHitPreview };
