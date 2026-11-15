/* @layer renderer-app @kind types */
type StartupRowKey = 'startupProfile' | 'startupStartGame' | 'startupFullscreen' | 'startupLoad' | 'startupQuickSlot' | 'startupSaveName';

interface StartupRowText {
  label: string;
  description: string;
}

interface StartupRowProps {
  settingKey: StartupRowKey;
}

export type { StartupRowKey, StartupRowProps, StartupRowText };
