/* @layer renderer-app @kind logic */
import type { SettingsInput } from '@drizztdourden08/tessera/composites';
import type { StartupLoad } from '@app/startup-options';
import { LAST_USED_PROFILE, LOAD_KIND_OPTIONS, QUICK_SLOT_OPTIONS } from '../startup.constants';
import type { StartupInputContext } from './build-startup-input.type';

const loadFromKind = (kind: string): StartupLoad => {
  if (kind === 'quick') return { kind: 'quick', slot: 0 };
  if (kind === 'named') return { kind: 'named', name: '' };
  if (kind === 'auto') return { kind: 'auto' };
  return { kind: 'none' };
};

const profileInput = ({ options, patch, profiles }: StartupInputContext): SettingsInput => ({
  kind: 'select',
  value: options.profile ?? LAST_USED_PROFILE,
  options: [{ value: LAST_USED_PROFILE, label: 'Last used' }, ...profiles.map((profile) => ({ value: profile.id, label: profile.name }))],
  onChange: (id) => patch({ profile: id === LAST_USED_PROFILE ? null : id }),
});

const quickSlotInput = ({ options, patch }: StartupInputContext): SettingsInput => ({
  kind: 'select',
  value: String((options.load.kind === 'quick' ? options.load.slot : 0) + 1),
  options: QUICK_SLOT_OPTIONS,
  onChange: (value) => patch({ load: { kind: 'quick', slot: Number(value) - 1 } }),
});

const saveNameInput = ({ options, patch, saveNames }: StartupInputContext): SettingsInput => {
  const value = options.load.kind === 'named' ? options.load.name : '';
  const onChange = (name: string): void => patch({ load: { kind: 'named', name } });
  if (options.profile === null) return { kind: 'text', value, onChange, placeholder: 'Save name' };
  return { kind: 'select', value, onChange, options: saveNames.map((name) => ({ value: name, label: name })) };
};

const buildStartupInput = (context: StartupInputContext): SettingsInput => {
  const { key, options, patch } = context;
  if (key === 'startupProfile') return profileInput(context);
  if (key === 'startupStartGame') return { kind: 'toggle', value: options.startGame, onChange: (startGame) => patch({ startGame }) };
  if (key === 'startupFullscreen') return { kind: 'toggle', value: options.fullscreen, onChange: (fullscreen) => patch({ fullscreen }) };
  if (key === 'startupLoad') {
    return { kind: 'select', value: options.load.kind, options: LOAD_KIND_OPTIONS, onChange: (kind) => patch({ load: loadFromKind(kind) }) };
  }
  if (key === 'startupQuickSlot') return quickSlotInput(context);
  return saveNameInput(context);
};

export { buildStartupInput };
