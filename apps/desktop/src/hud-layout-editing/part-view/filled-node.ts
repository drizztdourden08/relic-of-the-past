/* @layer renderer-components @kind logic */
import { fillInputs } from '@rotp/hud';
import { isHudNode } from '../node-edits';
import { splitPlacement } from '../part-edits';
import { NOTHING_GIVEN } from './part-view.constants';
import { partUseAt } from './part-use-at';
import type { GivenInputs, HudNode, HudPart } from '@rotp/hud';
import type { PartWanted } from './part-view.type';

const lookOfUse = ({ layout, path }: PartWanted, steps: readonly GivenInputs[]): object => {
  const place = path.at(-1);
  const use = place && partUseAt(layout, place);
  if (!use) return {};
  const { kind: _kind, element: _element, ...rest } = use;
  return fillInputs(splitPlacement(rest as HudNode).look, steps.at(-2) ?? NOTHING_GIVEN) as object;
};

const filledNode = (wanted: PartWanted, { node }: HudPart, steps: readonly GivenInputs[]): HudNode => {
  const filled = { ...lookOfUse(wanted, steps), ...(fillInputs(node, steps.at(-1) ?? NOTHING_GIVEN) as object) };
  return isHudNode(filled) ? filled : node;
};

export { filledNode };
