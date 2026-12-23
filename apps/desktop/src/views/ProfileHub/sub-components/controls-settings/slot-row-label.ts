/* @layer renderer-components @kind logic */
import type { SlotRowLabelArgs } from './slot-clashes.type';

const slotRowLabel = ({ label, index, clashes, nameOf, t }: SlotRowLabelArgs): string => {
  const names = clashes.filter((clash) => clash.slot.index === index).map((clash) => nameOf(clash.other));
  return names.length > 0 ? t('profiles:controls.clash.row', { label, name: names.join(', ') }) : label;
};

export { slotRowLabel };
