/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { PauseBorderBox } from '@app/primitives/PauseBorderBox';
import { PauseButtonLabel } from '@app/composites/PauseButtonLabel';
import { ITEM_GRID, ITEM_SLOT_COUNT, SNES_TILE } from '../InventoryEditor.constants';
import { shownValueOf } from '../behavior/shown-value-of';
import { useSlotClick } from '../behavior/useSlotClick';
import { EditorHeading } from './EditorHeading';
import { ItemGridCell } from './ItemGridCell';
import type { ItemGridEditorProps } from '../InventoryEditor.type';

const ItemGridEditor = (props: ItemGridEditorProps) => {
  const { view, specs, marked, hovered, scale, spritesBase, onHover, onOpen, write } = props;
  const { items, bottles } = view;
  const { click, flashKey, isFlashing } = useSlotClick({ onOpen, write });
  const tile = SNES_TILE * scale;

  const cells = Array.from({ length: ITEM_SLOT_COUNT }, (_, slot) => {
    const spec = specs.get(slot);
    if (!spec) return null;
    const value = items[slot] ?? 0;
    return (
      <ItemGridCell
        key={flashKey(slot)}
        slot={slot}
        spec={spec}
        value={value}
        shown={shownValueOf(slot, value, bottles)}
        selected={hovered === slot}
        flash={isFlashing(slot)}
        marked={marked.has(slot)}
        scale={scale}
        spritesBase={spritesBase}
        onClick={click}
        onOpen={onOpen}
        onHover={onHover}
      />
    );
  });

  return (
    <Box className="inventory-editor__panel">
      <PauseBorderBox color="green" cols={ITEM_GRID.cols} rows={ITEM_GRID.rows} scale={scale} spritesBase={spritesBase}>
        <Box className="inventory-editor__corner">
          <PauseButtonLabel button="y" scale={scale} spritesBase={spritesBase} />
        </Box>
        <Box
          className="inventory-editor__grid"
          style={{
            gridTemplateColumns: `repeat(${ITEM_GRID.gridCols}, ${tile * 2}px)`,
            gridTemplateRows: `repeat(${ITEM_GRID.gridRows}, ${tile * 2}px)`,
            gap: tile,
            top: tile * ITEM_GRID.top,
            left: tile * ITEM_GRID.left,
          }}
        >
          {cells}
        </Box>
      </PauseBorderBox>
      <Box className="inventory-editor__label" style={{ left: tile * ITEM_GRID.left }}>
        <EditorHeading name="item" tiles={2} cols={ITEM_GRID.cols - ITEM_GRID.left} scale={scale} spritesBase={spritesBase} />
      </Box>
    </Box>
  );
};

export { ItemGridEditor };
