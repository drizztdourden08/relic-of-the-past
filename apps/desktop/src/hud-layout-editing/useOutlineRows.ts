/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { matchingRows } from './matching-rows';
import { nodeTitle } from './node-name';
import { outlineRows } from './outline-rows';
import type { HudNode } from '@rotp/hud';
import type { OutlineRows, OutlineRowsInput } from './outline-rows.type';

const useOutlineRows = (input: OutlineRowsInput): OutlineRows => {
  const t = useT();
  const { doc, slots, collapsedNodeIds } = input;
  const [query, setQuery] = useState('');
  const titleOf = useCallback((node: HudNode) => nodeTitle(node, t, slots), [slots, t]);
  const rows = useMemo(
    () => (query.trim() ? matchingRows(doc, query, titleOf) : outlineRows(doc, collapsedNodeIds)),
    [collapsedNodeIds, doc, query, titleOf],
  );

  return { rows, titleOf, query, setQuery };
};

export { useOutlineRows };
