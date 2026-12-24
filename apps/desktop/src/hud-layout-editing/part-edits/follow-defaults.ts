/* @layer renderer-components @kind logic */
import { nodeIds, renameAddress } from '@rotp/hud';
import { partRootKey } from '../layout-roots';
import { editPart } from './edit-part';
import { withInputs } from './with-inputs';
import type { HudLayout, HudPartInput } from '@rotp/hud';
import type { Addresses, AddressInputs } from './part-edits.type';

const followed = (input: HudPartInput, names: Addresses): HudPartInput => {
  const { default: standard } = input;
  return typeof standard === 'string' ? { ...input, default: renameAddress(standard, names) } : input;
};

const followDefaults = (
  layout: HudLayout, moved: ReadonlyMap<string, Addresses>, wanted: AddressInputs,
): HudLayout => [...wanted].reduce((done, [name, inputs]) => {
  const addresses = moved.get(partRootKey(name));
  if (!addresses?.size) return done;
  return editPart(name, (part) => {
    const own = new Set(nodeIds(part.node));
    const names = new Map([...addresses].filter(([id]) => !own.has(id)));
    return withInputs(part, Object.fromEntries(Object.entries(part.inputs ?? {}).map(([input, entry]) => [
      input, inputs.includes(input) ? followed(entry, names) : entry,
    ])));
  })(done);
}, layout);

export { followDefaults };
