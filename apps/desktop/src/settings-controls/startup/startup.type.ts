/* @layer renderer-app @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';

type StartupRowKey = 'startupProfile' | 'startupStartGame' | 'startupFullscreen' | 'startupLoad' | 'startupQuickSlot' | 'startupSaveName';

interface StartupRowText {
  label: Message;
  description: Message;
}

interface StartupRowProps {
  settingKey: StartupRowKey;
}

export type { StartupRowKey, StartupRowProps, StartupRowText };
