/* @layer renderer-components @kind logic */
import type { PlacedNode } from '@rotp/hud';
import { draftId } from './draft-id';
import type { ShownPlace } from './hidden-part.type';

const shownEntriesOf = (placed: readonly PlacedNode[], kept: readonly ShownPlace[]): readonly PlacedNode[] => {
  const shown = new Set(kept.map(({ element }) => element));
  return placed.filter(({ id }) => shown.has(draftId(id)));
};

export { shownEntriesOf };
