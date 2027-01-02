/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { PauseBorderBox } from '../../primitives/PauseBorderBox';
import { PauseItemSlot } from '../../composites/PauseItemSlot';
import { PauseButtonLabel } from '../../composites/PauseButtonLabel';
import { PausePanelTitle } from '../../composites/PausePanelTitle';
import { APART_SHAPE, GRID_ROWS, HEADING_INSET, INNER_ROWS, USUAL_SHAPE } from './PauseItemGrid.constants';
import type { PauseItemGridProps } from './PauseItemGrid.type';

const PauseItemGrid = (props: PauseItemGridProps) => {
  const { items, apart, selectedIndex, staticSelection, brackets, headings, scale, spritesBase, className } = props;
  const tile = 8 * scale;
  const { innerCols, columns, inset } = apart ? APART_SHAPE : USUAL_SHAPE;
  const cells = apart ?? Array.from({ length: columns * GRID_ROWS }, (_, slot) => ({ slot, value: items[slot] ?? 0 }));

  return (
    <HudBox layout="relative" className={className}>
    <PauseBorderBox color="green" cols={innerCols} rows={INNER_ROWS} scale={scale} spritesBase={spritesBase}>
      {!apart && (
        <HudBox layout="at-origin">
          <PauseButtonLabel button="y" scale={scale} spritesBase={spritesBase} />
        </HudBox>
      )}

      <HudBox style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, ${tile * 2}px)`,
        gridTemplateRows: `repeat(${GRID_ROWS}, ${tile * 2}px)`,
        gap: `${tile}px`,
        position: 'absolute',
        top: tile,
        left: tile * inset,
      }}>
        {cells.map(({ slot, value }, i) => (
          <PauseItemSlot
            key={i}
            saveSlotIndex={slot}
            itemValue={value}
            selected={i === selectedIndex}
            animate={!staticSelection}
            brackets={brackets}
            scale={scale}
            spritesBase={spritesBase}
          />
        ))}
      </HudBox>
    </PauseBorderBox>
    <PausePanelTitle name="item" word={headings?.item} cols={innerCols} inset={HEADING_INSET} scale={scale} spritesBase={spritesBase} />
    </HudBox>
  );
};

export { PauseItemGrid };
