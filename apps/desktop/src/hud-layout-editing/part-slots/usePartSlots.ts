/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { addInput } from '../part-edits';
import { samplesOf } from './samples-of';
import type { OpenPart } from '../part-view';
import type { LayoutChange } from '../layout-roots';
import type { StepOptions } from '../draft-history';
import type { PartSlots } from './part-slots.type';

const usePartSlots = (
  opened: OpenPart | null, step: (change: LayoutChange, options?: StepOptions) => void,
): PartSlots | null => useMemo(() => {
  if (!opened) return null;
  const { name: partName, part, given } = opened;
  return {
    part: partName,
    inputs: Object.entries(part.inputs ?? {}).map(([name, { kind }]) => ({ name, kind })),
    samples: samplesOf(part, given),
    add: ({ name, kind }, value) => (
      step(addInput({ part: partName, input: name }, { kind, default: value }), { joinsNext: true })
    ),
  };
}, [opened, step]);

export { usePartSlots };
