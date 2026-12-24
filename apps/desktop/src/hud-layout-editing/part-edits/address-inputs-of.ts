/* @layer renderer-components @kind logic */
import { PROBE } from './address-inputs-of.constants';
import { INPUT_MARK } from './part-edits.constants';
import { partNamesOf } from './part-names-of';
import { renameAddresses } from './rename-addresses';
import type { HudLayout } from '@rotp/hud';
import type { AddressInputs } from './part-edits.type';

const holdsAddress = (node: unknown, input: string, known: AddressInputs): boolean => {
  const probed = renameAddresses(node, new Map([[`${INPUT_MARK}${input}`, PROBE]]), known);
  return JSON.stringify(probed) !== JSON.stringify(node);
};

const sizeOf = (inputs: AddressInputs): number => [...inputs.values()].flat().length;

const addressInputsOf = (parts: HudLayout['parts'], known: AddressInputs = new Map()): AddressInputs => {
  const found = new Map(partNamesOf(parts).flatMap((name) => {
    const { inputs = {}, node } = parts?.[name] ?? {};
    const wanted = Object.entries(inputs)
      .filter(([input, { kind }]) => kind === 'element' || holdsAddress(node, input, known))
      .map(([input]) => input);
    return wanted.length > 0 ? [[name, wanted] as const] : [];
  }));
  return sizeOf(found) === sizeOf(known) ? found : addressInputsOf(parts, found);
};

export { addressInputsOf };
