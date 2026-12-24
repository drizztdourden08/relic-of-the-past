/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { outlineRowClasses } from '@app/hud-layout-editing/outline-row-classes';
import { OutlineCaret } from './OutlineCaret';
import { OutlineName } from './OutlineName';
import { OutlineRowButtons } from './OutlineRowButtons';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import type { OutlineRowProps } from './OutlineRow.type';

const isMenuKey = (event: ReactKeyboardEvent): boolean =>
  event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey);

const OutlineRow = (props: OutlineRowProps) => {
  const { row, title, state, marks, missingSlots, rowRef, actions } = props;
  const { node, depth, locked, isScreen } = row;
  const { id } = node;
  const hasMenu = !locked && !isScreen;
  const isPinned = marks.pinned.isOn(id);
  const movable = hasMenu && !isPinned;

  const openMenu = (event: { preventDefault: () => void }): void => {
    event.preventDefault();
    actions.onOpenMenu(id);
  };

  const handleKeyDown = (event: ReactKeyboardEvent): void => {
    if (hasMenu && isMenuKey(event)) openMenu(event);
    else if (movable) actions.onKeyDown(id, event);
  };

  return (
    <Box
      ref={rowRef}
      className={outlineRowClasses({ ...state, locked, isScreen, hidden: marks.hidden.isOn(id), pinned: isPinned })}
      style={{ paddingLeft: `calc(var(--space-xs) + ${depth} * var(--space-md))` }}
      data-outline-row={id}
      data-outline-locked={locked ? '' : undefined}
      onPointerDown={movable ? (event) => actions.onDragStart(event, id) : undefined}
      onKeyDown={handleKeyDown}
      onContextMenu={hasMenu ? openMenu : undefined}
    >
      <OutlineCaret row={row} title={title} springing={state.springing} onToggle={() => actions.onToggleCollapse(id)} />
      <OutlineName row={row} title={title} missingSlots={missingSlots} selected={state.selected} onSelect={() => actions.onSelect(id)} />
      {!isScreen && (
        <OutlineRowButtons id={id} title={title} marks={marks} onRemove={movable ? () => actions.onRemove(id) : undefined} />
      )}
    </Box>
  );
};

export { OutlineRow };
