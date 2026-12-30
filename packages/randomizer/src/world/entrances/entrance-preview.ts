/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { caveGroupsOf } from './cave-groups-of';
import { dungeonGroupsOf } from './dungeon-groups-of';
import { WHOLE_SHARE } from './entrance-draw.constants';
import type { BlockSetting, SettingRange } from '../setting-pattern';
import type { EntranceGroups, EntranceSetting } from './entrances.type';

const takingPart = (groups: EntranceGroups, [least, most]: SettingRange): SettingRange => {
  const share = (percent: number) => Math.round((groups.flat().length * percent) / WHOLE_SHARE);
  return [share(least), share(most)];
};

const dungeonLine = ([from, to]: SettingRange): Text => (from === to
  ? msg('randomizer-world:block.entrances.preview.count', { count: to })
  : msg('randomizer-world:block.entrances.preview.span', { from, to }));

const caveLine = ([from, to]: SettingRange): Text => (from === to
  ? msg('randomizer-world:block.entrances.preview.caves.count', { count: to })
  : msg('randomizer-world:block.entrances.preview.caves.span', { from, to }));

const entrancePreview = ({ common }: BlockSetting): readonly Text[] => {
  const setting = common as EntranceSetting;
  const [dungeons, caves] = [dungeonGroupsOf(setting), caveGroupsOf(setting)];
  if (dungeons.length + caves.length === 0) return [msg('randomizer-world:block.entrances.preview.original')];
  return [
    ...(dungeons.length > 0 ? [dungeonLine(takingPart(dungeons, setting.move))] : []),
    ...(caves.length > 0 ? [caveLine(takingPart(caves, setting.move))] : []),
    setting.worlds ? msg('randomizer-world:block.entrances.preview.mixed') : msg('randomizer-world:block.entrances.preview.apart'),
  ];
};

export { entrancePreview };
