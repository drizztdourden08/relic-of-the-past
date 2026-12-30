/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { fieldValueIs } from '../setting-pattern';
import { digTiles } from './dig-tiles';
import { GROVE_PARTS } from './grove-parts.constants';
import type { BlockSetting } from '../setting-pattern';

const flutePreview = ({ common: { spot, parts } }: BlockSetting): readonly Text[] => {
  if (spot !== true) return [msg('randomizer-world:block.flute.preview.original')];
  const ticked = parts !== undefined && fieldValueIs.list(parts) ? parts : [];
  return [msg('randomizer-world:block.flute.preview', {
    way: ticked.length === GROVE_PARTS.length ? 'all' : 'some',
    count: digTiles(ticked).length,
    get parts() { return GROVE_PARTS.filter(({ value }) => ticked.includes(value)).map(({ label }) => optionText(label)).join(', '); },
  })];
};

export { flutePreview };
