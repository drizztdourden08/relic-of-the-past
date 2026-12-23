/* @layer renderer-components @kind component */
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { VirtualGrid } from '@drizztdourden08/tessera/composites';
import type { VirtualGridCellBind, VirtualGridHandle } from '@drizztdourden08/tessera/composites';
import { Box } from '@drizztdourden08/tessera/primitives';
import { hexDigitOf } from './behavior/hex-digit-of';
import { hexText } from './behavior/hex-text';
import { hexTiles } from './behavior/hex-tiles';
import { tileIndexOf } from './behavior/tile-index-of';
import { tileLook } from './behavior/tile-look';
import { useHexTyping } from './behavior/useHexTyping';
import { BYTE_DIGITS, HEX_COLUMNS, PENDING_MARK, TILE_COLUMNS, TILE_HEIGHT, TILE_WIDTH } from './HexGrid.constants';
import type { HexGridProps, HexKey, HexTile } from './HexGrid.type';
import { HexByteTile } from './sub-components/HexByteTile';
import { HexColumnHeads } from './sub-components/HexColumnHeads';
import './HexGrid.css';

const keyOf = ({ key }: HexTile): string => key;

const ownsKey = (event: HexKey): boolean => hexDigitOf(event) !== null;

/** Bytes as a grid of hex pairs, sixteen to a row, drawn only where in view. A byte is picked, tinted and typed over. */
const HexGrid = (props: HexGridProps) => {
  const { label, bytes, base, tintOf, dimmed, locked, marked, selected, readOnly = false, onSelect, onEdit } = props;
  const grid = useRef<VirtualGridHandle>(null);
  const tiles = useMemo(() => hexTiles(bytes.length), [bytes.length]);
  const { pending, type, drop } = useHexTyping({ readOnly, locked, onEdit });

  useEffect(() => {
    if (selected !== null) grid.current?.scrollToIndex(tileIndexOf(selected), 'nearest');
  }, [selected]);

  const follow = useCallback((index: number) => {
    const offset = tiles[index]?.offset ?? null;
    drop();
    if (offset !== null) onSelect(offset);
  }, [tiles, drop, onSelect]);

  const look = useCallback(
    (tile: HexTile) => tileLook(tile, { bytes, base, tintOf, dimmed, locked, marked, selected }),
    [bytes, base, tintOf, dimmed, locked, marked, selected],
  );

  const draw = useCallback(({ offset, row }: HexTile, _index: number, cell: VirtualGridCellBind) => {
    if (offset === null) return <Box {...cell}>{hexText(row * HEX_COLUMNS, BYTE_DIGITS + 1)}</Box>;
    const typed = pending?.offset === offset ? `${hexText(pending.high, 1)}${PENDING_MARK}` : hexText(bytes[offset] ?? 0, BYTE_DIGITS);
    const fixed = readOnly || locked?.(offset) === true;
    return <HexByteTile cell={cell} offset={offset} text={typed} picked={selected === offset} fixed={fixed} onSelect={onSelect} onType={type} />;
  }, [bytes, pending, selected, readOnly, locked, onSelect, type]);

  return (
    <Box className="hex-grid">
      <HexColumnHeads />
      <Box className="hex-grid__body">
        <VirtualGrid
          ref={grid}
          label={label}
          items={tiles}
          getKey={keyOf}
          columns={TILE_COLUMNS}
          tileWidth={TILE_WIDTH}
          tileHeight={TILE_HEIGHT}
          tileProps={look}
          renderTile={draw}
          ownsKey={ownsKey}
          onActiveChange={follow}
        />
      </Box>
    </Box>
  );
};

export { HexGrid };
