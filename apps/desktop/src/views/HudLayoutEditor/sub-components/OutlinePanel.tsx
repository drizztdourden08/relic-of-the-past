/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { Box, SearchInput, Text } from '@drizztdourden08/tessera/primitives';
import { primaryModifierLabel } from '@rotp/input-mapping';
import { usePlatform, useT } from '@drizztdourden08/brock-react';
import { DragGhost } from './DragGhost';
import { OutlineHint } from './OutlineHint';
import { OutlineRow } from './OutlineRow';
import { OutlineMenuHost } from './OutlineMenuHost';
import { slotsOf } from '@app/hud-layout-editing/new-node';
import { useNodeMarks } from '@app/hud-layout-editing/node-marks';
import { outlineRowState } from '@app/hud-layout-editing/outline-row-state';
import { rowRefFor } from '@app/hud-layout-editing/row-ref-for';
import { useOutlineCollapse } from '@app/hud-layout-editing/useOutlineCollapse';
import { useOutlineDrag } from '@app/hud-layout-editing/useOutlineDrag';
import { useOutlineKeys } from '@app/hud-layout-editing/useOutlineKeys';
import { useOutlineRows } from '@app/hud-layout-editing/useOutlineRows';
import { useOutlineScroll } from '@app/hud-layout-editing/useOutlineScroll';
import type { OutlinePanelProps } from './OutlinePanel.type';

const OutlinePanel = (props: OutlinePanelProps) => {
  const t = useT();
  const { doc, selectedId, slotNumbers, slots, onSelect, onRemove, onDuplicate, onDrop, parts } = props;
  const rowsRef = useRef<HTMLDivElement>(null);
  const [menuId, setMenuId] = useState<string | null>(null);
  const modifier = primaryModifierLabel(usePlatform().info.os);
  const marks = useNodeMarks(doc);
  const keys = useOutlineKeys({ doc, onDrop });
  const { drag, spring, dragging, preview, ghost } = useOutlineDrag({ doc, onDrop, rowsRef });
  const { collapsedNodeIds, toggleNodeCollapsed, expandNodeIds } = useOutlineCollapse();
  const { rows, titleOf, query, setQuery } = useOutlineRows({ doc, slots, collapsedNodeIds });
  const rowElements = useRef(new Map<string, HTMLElement>());
  const scroll = useOutlineScroll({ doc, selectedId, rowsRef, rowElements, expandNodeIds });

  const actions = {
    onSelect: (id: string) => { scroll.markSelf(id); onSelect(id); },
    onToggleCollapse: toggleNodeCollapsed,
    onRemove,
    onDragStart: drag.start,
    onKeyDown: keys.onRowKeyDown,
    onOpenMenu: setMenuId,
  };
  const activity = {
    selectedId, preview, sourceId: drag.sourceId, springingId: spring.pending, shakingId: keys.shaking,
  };

  return (
    <Box className="hud-outline">
      <SearchInput
        size="sm" value={query} onChange={setQuery}
        placeholder={t('hud-editor:outline.search')} aria-label={t('hud-editor:outline.search')}
      />
      <Box ref={rowsRef} className={`hud-outline__rows${dragging ? ' is-panning' : ''}`}>
        <Box className="hud-outline__pan is-up" aria-hidden />
        {rows.map((row) => (
          <OutlineRow
            key={row.node.id} row={row}
            title={titleOf(row.node)}
            state={outlineRowState(row.node.id, activity)}
            marks={marks}
            missingSlots={slotsOf(row.node).filter((slot) => !slotNumbers.includes(slot))}
            rowRef={rowRefFor(rowElements.current, row.node.id)}
            actions={actions}
          />
        ))}
        {rows.length === 0 && <Text className="hud-editor__hint">{t('hud-editor:outline.no-match')}</Text>}
        <Box className="hud-outline__pan is-down" aria-hidden />
      </Box>
      <OutlineMenuHost
        doc={doc}
        menuId={menuId}
        anchor={menuId ? rowElements.current.get(menuId) ?? null : null}
        marks={marks}
        actions={{ onStep: keys.step, onDuplicate, onRemove, parts }}
        onClose={() => setMenuId(null)}
      />
      <OutlineHint modifier={modifier} />
      <Text className="hud-outline__live" role="status" aria-live="polite">{keys.message}</Text>
      <DragGhost model={ghost} />
    </Box>
  );
};

export { OutlinePanel };
