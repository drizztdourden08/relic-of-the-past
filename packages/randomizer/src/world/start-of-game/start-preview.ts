/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { startGearPreview } from './start-gear-preview';
import type { BlockSetting } from '../setting-pattern';

const startPreview = ({ common }: BlockSetting): readonly Text[] => {
  const { mode, uncle } = common;
  return [
    msg('randomizer-world:block.start.preview', { mode: mode === 'open' ? 'open' : 'standard' }),
    msg('randomizer-world:block.start.preview.uncle', { uncle: mode === 'open' && uncle === 'anything' ? 'anything' : 'weapon' }),
    ...startGearPreview(common),
  ];
};

export { startPreview };
