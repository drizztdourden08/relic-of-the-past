/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingsInput } from '@drizztdourden08/tessera/composites';
import type { StartupLoad } from '@app/startup-options';
import { textOptions } from '../../text-options';
import { LAST_USED_PROFILE, LOAD_KIND_OPTIONS, QUICK_SLOT_OPTIONS } from '../startup.constants';
import type { StartupInputContext } from './build-startup-input.type';

const loadFromKind = (kind: string): StartupLoad => {
  if (kind === 'quick') return { kind: 'quick', slot: 0 };
  if (kind === 'named') return { kind: 'named', name: '' };
  if (kind === 'auto') return { kind: 'auto' };
  return { kind: 'none' };
};

const profileInput = ({ options, patch, profiles, text }: StartupInputContext): SettingsInput => ({
  kind: 'select',
  value: options.profile ?? LAST_USED_PROFILE,
  options: [{ value: LAST_USED_PROFILE, label: text(msg('settings-startup:profile.last-used')) }, ...profiles.map((profile) => ({ value: profile.id, label: profile.name }))],
  onChange: (id) => patch({ profile: id === LAST_USED_PROFILE ? null : id }),
});

const quickSlotInput = ({ options, patch, text }: StartupInputContext): SettingsInput => ({
  kind: 'select',
  value: String((options.load.kind === 'quick' ? options.load.slot : 0) + 1),
  options: textOptions(QUICK_SLOT_OPTIONS, text),
  onChange: (value) => patch({ load: { kind: 'quick', slot: Number(value) - 1 } }),
});

const saveNameInput = ({ options, patch, saveNames, streaming, text }: StartupInputContext): SettingsInput => {
  const value = options.load.kind === 'named' ? options.load.name : '';
  const onChange = (name: string): void => patch({ load: { kind: 'named', name } });
  if (options.profile === null) return { kind: 'text', value, onChange, placeholder: text(msg('settings-startup:save-name.placeholder')) };
  const labelOf = (name: string, index: number): string => (streaming ? text(msg('views-game-layer:streamer.save', { number: index + 1 })) : name);
  return { kind: 'select', value, onChange, options: saveNames.map((name, index) => ({ value: name, label: labelOf(name, index) })) };
};

const buildStartupInput = (context: StartupInputContext): SettingsInput => {
  const { key, options, patch, text } = context;
  if (key === 'startupProfile') return profileInput(context);
  if (key === 'startupStartGame') return { kind: 'toggle', value: options.startGame, onChange: (startGame) => patch({ startGame }) };
  if (key === 'startupFullscreen') return { kind: 'toggle', value: options.fullscreen, onChange: (fullscreen) => patch({ fullscreen }) };
  if (key === 'startupLoad') {
    return { kind: 'select', value: options.load.kind, options: textOptions(LOAD_KIND_OPTIONS, text), onChange: (kind) => patch({ load: loadFromKind(kind) }) };
  }
  if (key === 'startupQuickSlot') return quickSlotInput(context);
  return saveNameInput(context);
};

export { buildStartupInput };
