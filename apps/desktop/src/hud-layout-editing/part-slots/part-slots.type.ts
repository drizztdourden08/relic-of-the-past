/* @layer renderer-components @kind types */
import type { GivenInputs, HudInputKind, HudInputValue } from '@rotp/hud';

interface PartSlotInput { name: string; kind: HudInputKind }

interface PartSlots {
  part: string;
  inputs: readonly PartSlotInput[];
  samples: GivenInputs;
  add: (input: PartSlotInput, value: HudInputValue) => void;
}

interface FittingInput extends Pick<PartSlots, 'inputs' | 'samples'> {
  kinds: readonly HudInputKind[];
  accepts?: (sample: unknown) => boolean;
}

interface SlotStartInput {
  kinds: readonly HudInputKind[];
  label: string;
  taken: readonly string[];
  value: unknown;
}

interface SlotStart { input: PartSlotInput; value: HudInputValue }

export type { FittingInput, PartSlotInput, PartSlots, SlotStart, SlotStartInput };
