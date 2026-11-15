/* @layer renderer-app @kind constants */
import { QUICK_SLOTS } from '@app/storage/save-files/save-files.constants';
import type { StartupRowKey, StartupRowText } from './startup.type';

const STARTUP_ROWS: Readonly<Record<StartupRowKey, StartupRowText>> = {
  startupProfile: { label: 'Profile at startup', description: 'The profile the app opens on.' },
  startupStartGame: { label: 'Start in the game', description: 'Skip the hub and start the game right away.' },
  startupFullscreen: { label: 'Fullscreen on start', description: 'Open in fullscreen.' },
  startupLoad: { label: 'Load at startup', description: 'A save to load once the game starts.' },
  startupQuickSlot: { label: 'Quick save', description: 'The quick save slot to load.' },
  startupSaveName: { label: 'Save name', description: 'The manual save to load.' },
};

const STARTUP_ROW_KEYS = Object.keys(STARTUP_ROWS) as StartupRowKey[];

const LAST_USED_PROFILE = '';

const LOAD_KIND_OPTIONS = [
  { value: 'none', label: 'Nothing' },
  { value: 'quick', label: 'Quick save' },
  { value: 'named', label: 'Save by name' },
  { value: 'auto', label: 'Last auto-save' },
];

const QUICK_SLOT_OPTIONS = Array.from({ length: QUICK_SLOTS }, (_, index) => ({ value: String(index + 1), label: `Slot ${index + 1}` }));

export { LAST_USED_PROFILE, LOAD_KIND_OPTIONS, QUICK_SLOT_OPTIONS, STARTUP_ROW_KEYS, STARTUP_ROWS };
