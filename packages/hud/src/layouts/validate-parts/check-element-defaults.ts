/* @layer shared-hud @kind logic */
import { addressHead, nodeIds } from '../../engine/with-parts';
import { ANY_INPUT } from '../../engine/with-parts/with-parts.constants';
import { ISSUE } from '../issue-texts';
import type { Issues } from '../validate-box';
import type { PartTable } from './validate-parts.type';

const checkElementDefaults = (layout: Record<string, unknown>, parts: PartTable, issues: Issues): void => {
  const ids = new Set(nodeIds(layout));
  if ([...ids].some((id) => id.search(ANY_INPUT) >= 0)) return;
  Object.entries(parts).forEach(([name, { inputs = {} }]) => Object.entries(inputs).forEach(([input, own]) => {
    const { kind, default: address } = own;
    if (kind !== 'element' || typeof address !== 'string' || ids.has(addressHead(address))) return;
    issues.push({ path: `layout.parts.${name}.inputs.${input}.default`, message: ISSUE.noNode(address) });
  }));
};

export { checkElementDefaults };
