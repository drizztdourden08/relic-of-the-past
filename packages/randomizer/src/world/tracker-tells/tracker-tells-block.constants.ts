/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { TELLS_EVERYTHING, TRACKER_TELLS } from './tracker-tells.constants';
import { TRACKER_TELLS_HELP } from './tracker-tells-help.constants';
import { TRACKER_TELLS_LABELS } from './tracker-tells-labels.constants';
import { trackerTellsPreview } from './tracker-tells-preview';
import type { SettingBlock, SettingFields } from '../setting-pattern';
import type { TrackerTellsFields } from './tracker-tells.type';

const TRACKER_TELLS_BLOCK: SettingBlock<SettingFields, TrackerTellsFields> = {
  key: 'tracker',
  label: msg('randomizer-world:block.tracker'),
  help: msg('randomizer-world:block.tracker.help'),
  group: 'other',
  places: [{ id: 'seed', label: msg('randomizer-world:block.tracker') }],
  fields: {},
  common: {
    tells: {
      kind: 'pick',
      label: msg('randomizer-world:block.tracker.tells'),
      of: TRACKER_TELLS.map((value) => ({ value, label: TRACKER_TELLS_LABELS[value], help: TRACKER_TELLS_HELP[value] })),
      start: TELLS_EVERYTHING,
    },
  },
  commonIdle: () => true,
  presets: TRACKER_TELLS.map((tells) => ({
    id: tells, label: TRACKER_TELLS_LABELS[tells], help: TRACKER_TELLS_HELP[tells], common: { tells },
  })),
  preview: trackerTellsPreview,
};

export { TRACKER_TELLS_BLOCK };
