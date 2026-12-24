/* @layer renderer-components @kind logic */
import { fillInputs } from '@rotp/hud';
import { focusRoot } from '../layout-roots';
import { enclosingRepeatOf } from '../tree-context';
import type { GivenInputs, HudElement, HudNode, HudRepeatSpec } from '@rotp/hud';
import { NOTHING_GIVEN, PART_LIST_ID } from './part-view.constants';
import type { PartWanted } from './part-view.type';

type ListSource = Omit<HudRepeatSpec, 'type' | 'child'>;

const oneEntryOf = ({ list, item }: ListSource): ListSource =>
  ({ ...(list ? { list: { ...list, max: 1 } } : { count: 1 }), ...(item && { item }) });

const listAround = (
  { layout, path }: PartWanted, steps: readonly GivenInputs[], child: HudNode,
): HudElement | null => {
  const sources = path.map(({ rootKey, useId }) => enclosingRepeatOf(focusRoot(layout, rootKey), useId));
  const at = sources.findLastIndex((source) => source !== null);
  const source = sources[at];
  if (!source) return null;
  const filled = fillInputs(source, steps[at] ?? NOTHING_GIVEN) as ListSource;
  return { kind: 'element', id: PART_LIST_ID, element: { type: 'repeat', ...oneEntryOf(filled), child } };
};

export { listAround };
