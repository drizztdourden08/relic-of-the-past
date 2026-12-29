/* @layer renderer-components @kind types */
import type { I18n, Text } from '@drizztdourden08/brock-core/i18n';
import type { GameSettings } from '@rotp/features';

interface TrickSectionsArgs {
  settings: GameSettings;
  t: I18n['t'];
  text: (text: Text) => string;
}

export type { TrickSectionsArgs };
