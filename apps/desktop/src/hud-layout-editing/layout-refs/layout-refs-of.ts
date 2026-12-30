/* @layer renderer-components @kind logic */
import { isFrameId, layoutRootsOf, pagePathsOf, valueAt } from '../layout-roots';
import { walkNodes } from '../node-edits';
import { nodeTitle } from '../node-name';
import { wordsAt } from '../words-text';
import { EMPTY_REFS, PAGED_PLACES } from './layout-refs.constants';
import { placeOf } from './place-of';
import type { HudContainer } from '@rotp/hud';
import type { LayoutRef, LayoutRefs, LayoutRefsInput } from './layout-refs.type';

const nodesOf = ({ layout, t }: LayoutRefsInput, screen: HudContainer): readonly LayoutRef[] =>
  walkNodes({ ...layout, screen })
    .filter(({ node }) => !isFrameId(node.id))
    .map(({ node }) => ({ id: node.id, name: nodeTitle(node, t) }));

const pagesOf = ({ layout, say }: LayoutRefsInput): readonly LayoutRef[] =>
  pagePathsOf(layout).map((path) => {
    const id = String(valueAt(layout, [...path, 'id']) ?? '');
    return { id, name: wordsAt(layout, [...path, 'title'], say) || id };
  });

const layoutRefsOf = (input: LayoutRefsInput): LayoutRefs => {
  const { layout, rootKey, place = placeOf(input.rootKey) } = input;
  const near = layoutRootsOf(layout).filter((root) =>
    root.key === rootKey || (PAGED_PLACES.has(place) && placeOf(root.key) === place));
  return {
    place,
    nodes: near.flatMap((root) => nodesOf(input, root.node)),
    screenNodes: nodesOf(input, layout.screen),
    pages: pagesOf(input),
    panels: (layout.menu?.panels ?? []).map(({ id }) => ({ id, name: id })),
    choices: (layout.menu?.choices ?? []).map(({ id }) => ({ id, name: id })),
    palette: layout.palette ?? EMPTY_REFS.palette,
    parts: layout.parts ?? EMPTY_REFS.parts,
  };
};

export { layoutRefsOf };
