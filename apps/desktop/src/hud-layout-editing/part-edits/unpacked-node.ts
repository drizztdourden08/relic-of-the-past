/* @layer renderer-components @kind logic */
import { fillInputs, readInputs } from '@rotp/hud';
import { partFrame } from '../layout-roots';
import { isHudNode } from '../node-edits';
import { addressInputsOf } from './address-inputs-of';
import { innerNames } from './inner-names';
import { nestedNames } from './nested-names';
import { partOf } from './part-of';
import { renameAddresses } from './rename-addresses';
import { resolvedIdsOf } from './resolved-ids-of';
import { takenIds } from './taken-ids';
import type { HudLayout, HudNode } from '@rotp/hud';
import type { PartUseNode } from './part-edits.type';

const unpackedNode = (layout: HudLayout, rootKey: string, use: PartUseNode): HudNode | null => {
  const { kind: _kind, element, ...own } = use;
  const part = partOf(layout.parts, element.name);
  const given = part && readInputs(part, element.with);
  if (!given || !isHudNode(part.node)) return null;
  const names = new Map([...innerNames(part.node, takenIds(layout, rootKey)), [part.node.id, use.id]]);
  const addresses = nestedNames(names, resolvedIdsOf(layout, partFrame(part.node)));
  const tree = renameAddresses(fillInputs(part.node, given), addresses, addressInputsOf(layout.parts));
  const next = { ...(tree as object), ...own };
  return isHudNode(next) ? next : null;
};

export { unpackedNode };
