/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box, ProgressBar, Text } from '@drizztdourden08/tessera/primitives';
import { useRoomSize } from '@app/hooks/useRoomSize';
import { ValueBox } from '@app/primitives/ValueBox';
import { areaPlan } from '../behavior/area-plan';
import { areaWidth } from '../behavior/area-width';
import { AREA_COLUMNS_VARIABLE, AREA_ROWS_VARIABLE } from '../ChecksRoute.constants';
import type { AreaListProps } from '../ChecksRoute.type';

const AreaList = ({ areas }: AreaListProps) => {
  const { roomRef, width, height } = useRoomSize();
  const { columns, rows } = areaPlan({ count: areas.length, needs: areaWidth(areas), width, height });
  const values = useMemo(() => ({ [AREA_COLUMNS_VARIABLE]: columns, [AREA_ROWS_VARIABLE]: rows }), [columns, rows]);

  return (
    <ValueBox as="ul" ref={roomRef} className="stream-checks__areas" values={values}>
      {areas.slice(0, columns * rows).map(({ name, taken, total }) => (
        <Box as="li" key={name} className="stream-checks__area" data-done={taken === total || undefined} data-started={taken > 0 || undefined}>
          <Text as="span" className="stream-checks__name">{name}</Text>
          <Text as="span" mono numeric>{`${taken}/${total}`}</Text>
          <ProgressBar value={taken} max={total} tone="success" label={name} className="stream-checks__bar" />
        </Box>
      ))}
    </ValueBox>
  );
};

export { AreaList };
