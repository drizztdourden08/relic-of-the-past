/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const HINT_KEYS: Readonly<Record<string, MessageKey>> = {
  'other-file': 'save-studio-live:hint.other-file',
  'cheats-off': 'save-studio-live:hint.cheats-off',
  'values-off': 'save-studio-live:hint.values-off',
  'items-off': 'views-cheats:gate.off.items',
  'stats-off': 'views-cheats:gate.off.stats',
  'tools-off': 'save-studio-live:hint.tools-off',
  'not-in-play': 'save-studio-live:hint.not-in-play',
};

export { HINT_KEYS };
