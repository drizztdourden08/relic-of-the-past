/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { QUICK_SLOTS } from '@app/storage/save-files/save-files.constants';
import type { StartupRowKey, StartupRowText } from './startup.type';

const STARTUP_ROWS: Readonly<Record<StartupRowKey, StartupRowText>> = {
  startupProfile: { label: msg('settings-startup:startup-profile.label'), description: msg('settings-startup:startup-profile.description') },
  startupStartGame: { label: msg('settings-startup:startup-start-game.label'), description: msg('settings-startup:startup-start-game.description') },
  startupFullscreen: { label: msg('settings-startup:startup-fullscreen.label'), description: msg('settings-startup:startup-fullscreen.description') },
  startupLoad: { label: msg('settings-startup:startup-load.label'), description: msg('settings-startup:startup-load.description') },
  startupQuickSlot: { label: msg('settings-startup:startup-quick-slot.label'), description: msg('settings-startup:startup-quick-slot.description') },
  startupSaveName: { label: msg('settings-startup:startup-save-name.label'), description: msg('settings-startup:startup-save-name.description') },
};

const STARTUP_ROW_KEYS = Object.keys(STARTUP_ROWS) as StartupRowKey[];

const LAST_USED_PROFILE = 'last-used';

const LOAD_KIND_OPTIONS = [
  { value: 'none', label: msg('settings-startup:load-kind.none') },
  { value: 'quick', label: msg('settings-startup:load-kind.quick') },
  { value: 'named', label: msg('settings-startup:load-kind.named') },
  { value: 'auto', label: msg('settings-startup:load-kind.auto') },
];

const QUICK_SLOT_OPTIONS = Array.from({ length: QUICK_SLOTS }, (_, index) => ({
  value: String(index + 1),
  label: msg('settings-startup:quick-slot.option', { number: index + 1 }),
}));

export { LAST_USED_PROFILE, LOAD_KIND_OPTIONS, QUICK_SLOT_OPTIONS, STARTUP_ROW_KEYS, STARTUP_ROWS };
