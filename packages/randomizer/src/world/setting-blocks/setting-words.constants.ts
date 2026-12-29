/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice } from '../setting-pattern';

/** The ways a place can be set, in the words every block uses. */
const WAY = {
  original: { value: 'original', label: msg('randomizer-world:block.way.original') },
  bySeed: { value: 'by-seed', label: msg('randomizer-world:block.way.by-seed') },
  chosen: { value: 'chosen', label: msg('randomizer-world:block.way.chosen') },
  custom: { value: 'custom', label: msg('randomizer-world:block.way.custom') },
  open: { value: 'open', label: msg('randomizer-world:block.way.open') },
} as const satisfies Record<string, SettingChoice>;

const WAY_LABEL = msg('randomizer-world:block.way');

const ORIGINAL_PRESET = {
  id: 'original',
  label: msg('randomizer-world:block.preset.original'),
  help: msg('randomizer-world:block.preset.original.help'),
} as const;

export { ORIGINAL_PRESET, WAY, WAY_LABEL };
