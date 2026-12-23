/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { FillMode, PresetGroup } from '@rotp/navigation';
import type { PresetChoice } from './PresetPicker.type';

const PRESET_GROUPS: readonly PresetGroup[] = ['light', 'dark', 'story', 'loadout'];

const GROUP_KEYS: Record<PresetGroup, MessageKey> = {
  light: 'save-studio-presets:group.light',
  dark: 'save-studio-presets:group.dark',
  story: 'save-studio-presets:group.story',
  loadout: 'save-studio-presets:group.loadout',
};

const FILL_MODES: readonly FillMode[] = ['as-played', 'minimal'];

const MODE_KEYS: Record<FillMode, MessageKey> = {
  'as-played': 'save-studio-presets:mode.as-played',
  minimal: 'save-studio-presets:mode.minimal',
};

const FIRST_CHOICE: PresetChoice = { selectedId: null, mode: 'as-played', fresh: false, keep: true };

const REFUSED_LINE_KEY: MessageKey = 'save-studio-presets:refused.line';

/** The rows the list shows before it scrolls. */
const LIST_ROWS = 14;

/** The names a preview list spells out before it counts the rest. */
const SHOWN_NAMES = 12;

export { FILL_MODES, FIRST_CHOICE, GROUP_KEYS, LIST_ROWS, MODE_KEYS, PRESET_GROUPS, REFUSED_LINE_KEY, SHOWN_NAMES };
