/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { PauseBorderBox } from '../../primitives/PauseBorderBox';
import { PauseItemSlot } from '../../composites/PauseItemSlot';
import { PauseButtonLabel } from '../../composites/PauseButtonLabel';
import { PauseHeading } from '../../composites/PauseHeading';
import { GLYPH_SIZE } from '../../composites/PauseText';
import { INNER_ROWS, SHARED_SHAPE, SPLIT_SHAPE } from './PauseItemGrid.constants';
import type { PauseItemGridProps } from './PauseItemGrid.type';

const PauseItemGrid = (props: PauseItemGridProps) => {
  const { cells, split = false, selectedIndex, staticSelection, headings, scale, spritesBase, className } = props;
  const tile = 8 * scale;
  const { columns, innerCols, left, outset } = split ? SPLIT_SHAPE : SHARED_SHAPE;

  return (
    <HudBox layout="relative" className={className} style={{ marginLeft: -outset * tile }}>
    <PauseBorderBox color="green" cols={innerCols} rows={INNER_ROWS} scale={scale} spritesBase={spritesBase}>
      {!split && (
        <HudBox layout="at-origin">
          <PauseButtonLabel button="y" scale={scale} spritesBase={spritesBase} />
        </HudBox>
      )}

      <HudBox style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, ${tile * 2}px)`,
        gridTemplateRows: `repeat(4, ${tile * 2}px)`,
        gap: `${tile}px`,
        position: 'absolute',
        top: tile,
        left: tile * left,
      }}>
        {cells.map(({ slot, value }, i) => (
          <PauseItemSlot
            key={i}
            saveSlotIndex={slot}
            itemValue={value}
            selected={i === selectedIndex}
            animate={!staticSelection}
            scale={scale}
            spritesBase={spritesBase}
          />
        ))}
      </HudBox>
    </PauseBorderBox>
    <HudBox style={{ position: 'absolute', top: 0, left: tile * 2, zIndex: 1, background: 'black' }}>
      <PauseHeading
        name="item" tiles={2} word={headings?.item} fit={(innerCols - 2) * GLYPH_SIZE}
        scale={scale} spritesBase={spritesBase}
      />
    </HudBox>
    </HudBox>
  );
};

export { PauseItemGrid };
