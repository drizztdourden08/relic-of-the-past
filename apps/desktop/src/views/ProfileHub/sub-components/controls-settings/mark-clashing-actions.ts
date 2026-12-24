/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { ActionDef } from '@drizztdourden08/brock-input/renderer';
import { slotName } from '@rotp/input-mapping';
import type { SlotClash } from './slot-clashes.type';

const slotsOf = (action: string, clashes: readonly SlotClash[]): string[] => clashes
  .filter((clash) => clash.other.kind === 'function' && clash.other.action === action)
  .map((clash) => slotName(clash.slot.index));

const markClashingActions = (defs: readonly ActionDef[], clashes: readonly SlotClash[], t: I18n['t']): readonly ActionDef[] =>
  defs.map((def) => {
    const slots = slotsOf(def.id, clashes);
    return slots.length > 0 ? { ...def, middleLabel: t('profiles:controls.clash.also', { name: slots.join(', ') }) } : def;
  });

export { markClashingActions };
