/* @layer renderer-components @kind types */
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

export type { ClashNameOf, ClashOther, SlotClash, SlotClashesProps };
