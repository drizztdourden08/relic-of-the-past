/* @layer renderer-components @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { BindingSlot } from '@drizztdourden08/brock-input';
import type { FunctionAction } from '@rotp/features';

type ClashOther = { kind: 'function'; action: FunctionAction } | { kind: 'verb'; id: string };

interface SlotClash {
  slot: BindingSlot;
  other: ClashOther;
}

type ClashNameOf = (other: ClashOther) => string;

interface SlotClashesProps {
  clashes: readonly SlotClash[];
  nameOf: ClashNameOf;
  onClear: (clash: SlotClash) => void;
}

interface SlotRowLabelArgs {
  label: string;
  index: number;
  clashes: readonly SlotClash[];
  nameOf: ClashNameOf;
  t: I18n['t'];
}

export type { ClashNameOf, ClashOther, SlotClash, SlotClashesProps, SlotRowLabelArgs };
