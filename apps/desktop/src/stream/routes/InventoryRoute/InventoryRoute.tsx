/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { Box, Image } from '@drizztdourden08/tessera/primitives';
import { useStreamStore } from '../../store/useStreamStore';
import { COLUMNS_VARIABLE, NO_IDS } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';
import { inventoryCells } from './behavior/inventory-cells';

const InventoryRoute = ({ options }: RoutePageProps) => {
  const items = useStreamStore((s) => s.slices.tracker?.items) ?? NO_IDS;
  const cells = useMemo(() => inventoryCells(new Set(items)), [items]);
  const style = useMemo(() => ({ [COLUMNS_VARIABLE]: Number(options.columns) }) as CSSProperties, [options.columns]);

  return (
    <Box className="stream-grid" style={style}>
      {cells.map(({ id, art, isHeld }) => (
        <Box key={id} className="stream-grid__cell" data-held={isHeld}>
          <Image className="stream-grid__art" src={art} alt="" draggable={false} />
        </Box>
      ))}
    </Box>
  );
};

export { InventoryRoute };
