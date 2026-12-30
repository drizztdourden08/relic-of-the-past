/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { getScreen } from '@rotp/game-data';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import { namedText } from '../options/named-text';
import { WAY } from '../setting-blocks/setting-words.constants';
import { CAVE_DOORS } from './cave-doors.constants';
import { doorsByMap } from './doors-by-map';
import { DUNGEON_DOORS } from './dungeon-doors.constants';
import { tickGroupsOf } from './tick-groups-of';
import type { SettingChoice } from '../setting-pattern';

const AMONG: SettingChoice = { value: 'among', label: msg('randomizer-world:block.entrances.way.among') };

const DOOR_WAYS: readonly SettingChoice[] = [WAY.original, AMONG];

const NEVER_CHOICES: readonly SettingChoice[] = doorsByMap(DUNGEON_DOORS).map(({ id, dungeonId }) => ({
  value: id,
  label: msg('randomizer-world:block.entrances.place', {
    part: id,
    get dungeon() { return id === 'sanctuary' ? namedText('record-places:location-023.name', 'Sanctuary') : dungeonNameText(dungeonId); },
  }),
}));

const STAY_CHOICES: readonly SettingChoice[] = doorsByMap(CAVE_DOORS).map(({ id, screenId }) => ({
  value: id,
  get label() { return namedText(`record-screens:${screenId}.name`, getScreen(screenId).name); },
}));

const NEVER_GROUPS = tickGroupsOf(doorsByMap(DUNGEON_DOORS));

const STAY_GROUPS = tickGroupsOf(doorsByMap(CAVE_DOORS));

export { AMONG, DOOR_WAYS, NEVER_CHOICES, NEVER_GROUPS, STAY_CHOICES, STAY_GROUPS };
