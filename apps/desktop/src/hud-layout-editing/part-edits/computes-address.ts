/* @layer renderer-components @kind logic */
import { fillInputs, nodeIds, readInputs } from '@rotp/hud';
import { FOLLOWED } from './computes-address.constants';
import { partOf } from './part-of';
import { renameAddresses } from './rename-addresses';
import type { HudLayout, HudPartSpec } from '@rotp/hud';
import type { Addresses, AddressInputs } from './part-edits.type';

const computesAddress = (
  parts: HudLayout['parts'], use: HudPartSpec, moved: Addresses, inputs: AddressInputs,
): boolean => {
  const part = partOf(parts, use.name);
  const given = part && readInputs(part, use.with);
  if (!given) return false;
  const followed = (inputs.get(use.name) ?? []).map((input) => [input, FOLLOWED] as const);
  const tree = fillInputs(part.node, new Map([...given, ...followed]));
  const own = new Set(nodeIds(part.node));
  const names = new Map([...moved].filter(([id]) => !own.has(id)));
  return JSON.stringify(renameAddresses(tree, names, inputs)) !== JSON.stringify(tree);
};

export { computesAddress };
