/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { Box, Image } from '@drizztdourden08/tessera/primitives';
import { getItemSprite } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { useStreamStore } from '../../store/useStreamStore';
import { COLUMNS_VARIABLE, NO_IDS } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';

const InventoryRoute = ({ options }: RoutePageProps) => {
  const items = useStreamStore((s) => s.slices.tracker?.items) ?? NO_IDS;
  const style = useMemo(() => ({ [COLUMNS_VARIABLE]: Number(options.columns) }) as CSSProperties, [options.columns]);

  return (
    <Box className="stream-grid" style={style}>
      {items.map((id) => {
        const sprite = getItemSprite(id as ItemId);
        return sprite ? <Image key={id} className="stream-grid__cell" src={sprite} alt="" draggable={false} /> : null;
      })}
    </Box>
  );
};

export { InventoryRoute };
