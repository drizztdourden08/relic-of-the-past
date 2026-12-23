/* @layer renderer-components @kind logic */
import { profileWithSlots, setSlotBinding } from '@drizztdourden08/brock-input';
import type { BindingSlot } from '@drizztdourden08/brock-input';
import type { ControlsContext } from '@drizztdourden08/brock-input/renderer';
import type { FunctionMapping } from '@rotp/features';
import type { SettingsChange } from './controls-settings.type';
import { NONE_BINDING } from './none-binding.constants';
import type { SlotClash } from './slot-clashes.type';

interface ClearClashArgs {
  context: ControlsContext;
  slots: readonly BindingSlot[];
  functions: readonly FunctionMapping[];
  onChange: SettingsChange;
}

const clearClash = ({ context, slots, functions, onChange }: ClearClashArgs) => ({ slot, other }: SlotClash): void => {
  if (other.kind === 'function') {
    onChange({
      functionMappings: functions.map((mapping) => (
        mapping.action === other.action ? { ...mapping, binding: NONE_BINDING, icon: null } : mapping
      )),
    });
    return;
  }
  const { profile, updateProfile } = context;
  if (profile) updateProfile(profileWithSlots(profile, setSlotBinding(slots, slot.index, NONE_BINDING)));
};

export { clearClash };
