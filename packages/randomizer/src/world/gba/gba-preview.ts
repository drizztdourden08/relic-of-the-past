/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { gbaText } from './gba-texts';
import { GBA_SWITCHES, RIDDLE_COUNT, TECHNIQUE_OFF } from './gba.constants';
import { isGbaBuilt } from './is-gba-built';
import type { BlockSetting } from '../setting-pattern';

const gbaPreview = ({ common }: BlockSetting): readonly Text[] => {
  const { technique, riddles, riddle_items: items } = common;
  const most = technique === 'riddles' ? RIDDLE_COUNT - 1 : RIDDLE_COUNT;
  const lines: Text[] = [
    ...(technique === TECHNIQUE_OFF ? [] : [msg('randomizer-world:block.gba.preview.technique', { way: String(technique) })]),
    ...(riddles === true ? [msg('randomizer-world:block.gba.preview.riddles', { count: Math.min(Number(items), most) })] : []),
    ...GBA_SWITCHES.filter(([key, , entry]) => common[key] === true && isGbaBuilt(entry)).map(([key]) => gbaText(`${key}.help`)),
  ];
  return lines.length === 0 ? [msg('randomizer-world:block.gba.preview.none')] : lines;
};

export { gbaPreview };
