/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SettingsInput } from '@drizztdourden08/tessera/composites';
import type { GbaEntry, GbaValue } from '@rotp/features';
import { MOST_SEGMENTS } from './gba-input.constants';
import { gbaTextKey } from './gba-text-key';

const gbaInput = (entry: GbaEntry, value: GbaValue, onChange: (value: GbaValue) => void, t: I18n['t']): SettingsInput => {
  const { control } = entry;
  if (control.kind === 'switch') return { kind: 'toggle', value: value === true, onChange };
  if (control.kind === 'tiers') {
    const options = control.of.map((tier) => ({ value: tier, label: t(gbaTextKey(`tier.${tier}`)) }));
    return { kind: 'multi', value: Array.isArray(value) ? value : [], options, onChange };
  }
  const options = control.of.map((choice) => ({ value: choice, label: t(gbaTextKey(`choice.${choice}`)) }));
  return { kind: options.length > MOST_SEGMENTS ? 'select' : 'segmented', value: String(value), options, onChange };
};

export { gbaInput };
