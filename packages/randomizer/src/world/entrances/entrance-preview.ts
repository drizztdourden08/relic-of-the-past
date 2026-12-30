/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { WHOLE_SHARE } from './entrance-draw.constants';
import { entranceGroupsOf } from './entrance-groups-of';
import type { BlockSetting } from '../setting-pattern';
import type { EntranceSetting } from './entrances.type';

const entrancePreview = ({ common }: BlockSetting): readonly Text[] => {
  const { dungeons, move: [least, most], worlds, never } = common as EntranceSetting;
  if (dungeons === 'original') return [msg('randomizer-world:block.entrances.preview.original')];
  const free = entranceGroupsOf({ worlds, never }).flat().length;
  const [from, to] = [least, most].map((share) => Math.round((free * share) / WHOLE_SHARE)) as [number, number];
  return [
    from === to
      ? msg('randomizer-world:block.entrances.preview.count', { count: to })
      : msg('randomizer-world:block.entrances.preview.span', { from, to }),
    worlds ? msg('randomizer-world:block.entrances.preview.mixed') : msg('randomizer-world:block.entrances.preview.apart'),
  ];
};

export { entrancePreview };
