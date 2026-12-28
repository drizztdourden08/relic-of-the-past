/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box, Image } from '@drizztdourden08/tessera/primitives';
import { useStreamStore } from '../../store/useStreamStore';
import { NO_IDS } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';
import { gridPlan } from './behavior/grid-plan';
import { inventoryCells } from './behavior/inventory-cells';
import { useRoomSize } from './behavior/useRoomSize';
import './InventoryRoute.css';

const InventoryRoute = ({ options }: RoutePageProps) => {
  const items = useStreamStore((s) => s.slices.tracker?.items) ?? NO_IDS;
  const cells = useMemo(() => inventoryCells(new Set(items)), [items]);
  const { roomRef, width, height } = useRoomSize();
  const asked = Number(options.columns);
  const style = useMemo(() => {
    const { columns, cell, gap } = gridPlan({ count: cells.length, width, height }, asked);
    return { gridTemplateColumns: `repeat(${columns}, ${cell}px)`, gridAutoRows: `${cell}px`, gap };
  }, [cells.length, width, height, asked]);

  return (
    <Box ref={roomRef} className="stream-grid" style={style}>
      {cells.map(({ id, art, isHeld }) => (
        <Box key={id} className="stream-grid__cell" data-held={isHeld}>
          <Image className="stream-grid__art" src={art} alt="" fit="contain" pixelated draggable={false} />
        </Box>
      ))}
    </Box>
  );
};

export { InventoryRoute };
