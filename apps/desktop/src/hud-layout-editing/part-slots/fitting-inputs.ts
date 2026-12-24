/* @layer renderer-components @kind logic */
import type { FittingInput, PartSlotInput } from './part-slots.type';

const fittingInputs = ({ inputs, samples, kinds, accepts }: FittingInput): readonly PartSlotInput[] =>
  inputs.filter(({ name, kind }) => kinds.includes(kind) && (!accepts || accepts(samples.get(name))));

export { fittingInputs };
