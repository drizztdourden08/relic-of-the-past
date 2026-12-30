/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { SHARED_PLACE, settingOfPlace } from '../setting-pattern';
import { POT_PLACES } from './pot-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { PotSetting } from './pots.type';

const nothingPercentOf = ({ contents }: PotSetting): number => {
  const total = Object.values(contents).reduce((sum, share) => sum + share, 0);
  return total === 0 ? 100 : Math.round((contents['nothing'] ?? 0) * 100 / total);
};

const movesOf = ({ way, keys, switches }: PotSetting): string => {
  if (way === 'original' || (!keys && !switches)) return 'none';
  if (keys && switches) return 'both';
  return keys ? 'keys' : 'switches';
};

const potPreview = (setting: BlockSetting): readonly Text[] =>
  (setting.shared ? [SHARED_PLACE] : POT_PLACES).map(({ id, label }) => {
    const place = settingOfPlace(setting, id) as PotSetting;
    return msg('randomizer-world:block.pots.preview', {
      way: place.way, nothing: nothingPercentOf(place), moves: movesOf(place), get place() { return optionText(label); },
    });
  });

export { potPreview };
