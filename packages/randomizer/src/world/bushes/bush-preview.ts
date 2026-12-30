/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { SHARED_PLACE, settingOfPlace } from '../setting-pattern';
import { BUSH_PLACES } from './bush-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { BushSetting } from './bushes.type';

const percentOf = ({ contents }: BushSetting, content: string): number => {
  const total = Object.values(contents).reduce((sum, share) => sum + share, 0);
  return total === 0 ? 0 : Math.round((contents[content] ?? 0) * 100 / total);
};

const bushPreview = (setting: BlockSetting): readonly Text[] =>
  (setting.shared ? [SHARED_PLACE] : BUSH_PLACES).flatMap(({ id, label }) => {
    const place = settingOfPlace(setting, id) as BushSetting;
    const { way, ambush: [from, to] } = place;
    const holds = msg('randomizer-world:block.bushes.preview', {
      way, enemy: percentOf(place, 'enemy'), nothing: percentOf(place, 'nothing'), get place() { return optionText(label); },
    });
    if (way === 'custom' || to === 0) return [holds];
    return [holds, msg('randomizer-world:block.bushes.preview.ambush', { from, to, same: from === to ? 'yes' : 'no' })];
  });

export { bushPreview };
