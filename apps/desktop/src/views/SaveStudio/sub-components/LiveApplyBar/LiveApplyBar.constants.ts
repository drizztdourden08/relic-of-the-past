/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

/** Why the running game takes no change for the file shown, by the state that refuses. */
const HINT_KEYS: Readonly<Record<string, MessageKey>> = {
  'other-file': 'save-studio-live:hint.other-file',
  'cheats-off': 'save-studio-live:hint.cheats-off',
  'tools-off': 'save-studio-live:hint.tools-off',
  'not-in-play': 'save-studio-live:hint.not-in-play',
};

export { HINT_KEYS };
