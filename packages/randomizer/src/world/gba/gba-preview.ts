/* @layer shared-game @kind logic */
import type { Message, Text } from '@drizztdourden08/brock-core/i18n';
import { gbaText } from './gba-texts';
import { GBA_SWITCHES, TECHNIQUE_OFF } from './gba.constants';
import type { BlockSetting } from '../setting-pattern';

const words = (name: 'none' | 'technique' | 'riddles', params?: Message['params']): Message =>
  ({ key: `randomizer-world:block.gba.preview.${name}`, ...(params === undefined ? {} : { params }) });

const gbaPreview = ({ common }: BlockSetting): readonly Text[] => {
  const lines: Text[] = [
    ...(common.technique === TECHNIQUE_OFF ? [] : [words('technique', { way: String(common.technique) })]),
    ...(common.riddles === true ? [words('riddles', { count: Number(common.riddle_items) })] : []),
    ...GBA_SWITCHES.filter(([key]) => common[key] === true).map(([key]) => gbaText(`${key}.help`)),
  ];
  return lines.length === 0 ? [words('none')] : lines;
};

export { gbaPreview };
