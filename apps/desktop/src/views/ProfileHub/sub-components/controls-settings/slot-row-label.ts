/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { ClashNameOf, SlotClash } from './slot-clashes.type';

const slotRowLabel = (label: string, index: number, clashes: readonly SlotClash[], nameOf: ClashNameOf, t: I18n['t']): string => {
  const names = clashes.filter((clash) => clash.slot.index === index).map((clash) => nameOf(clash.other));
  return names.length > 0 ? t('profiles:controls.clash.row', { label, name: names.join(', ') }) : label;
};

export { slotRowLabel };
