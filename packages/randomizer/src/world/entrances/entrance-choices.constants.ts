/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import { WAY } from '../setting-blocks/setting-words.constants';
import { ENTRANCE_DOORS } from './entrance-doors.constants';
import type { SettingChoice } from '../setting-pattern';

const AMONG: SettingChoice = { value: 'among', label: msg('randomizer-world:block.entrances.way.among') };

const DUNGEON_WAYS: readonly SettingChoice[] = [WAY.original, AMONG];

const NEVER_CHOICES: readonly SettingChoice[] = ENTRANCE_DOORS.map(({ id, dungeonId }) => ({
  value: id,
  label: msg('randomizer-world:block.entrances.place', { part: id, get dungeon() { return dungeonNameText(dungeonId); } }),
}));

export { AMONG, DUNGEON_WAYS, NEVER_CHOICES };
