/* @layer shared-input @kind types */
import type { InputBinding, ModernBindings, ModernScheme, SlotIndex } from '@rotp/game-data';
import type { CoreVerb, ExtraVerb } from '../default-modern-bindings/default-modern-bindings.type';

interface ExtraVerbUse {
  bindings: ModernBindings;
  scheme: ModernScheme;
  others: readonly InputBinding[];
}

type ControlHolder =
  | { kind: 'verb'; id: CoreVerb | ExtraVerb }
  | { kind: 'slot'; index: SlotIndex }
  | { kind: 'other'; index: number };

interface HeldControl {
  holder: ControlHolder;
  binding: InputBinding;
}

export type { ControlHolder, ExtraVerbUse, HeldControl };
