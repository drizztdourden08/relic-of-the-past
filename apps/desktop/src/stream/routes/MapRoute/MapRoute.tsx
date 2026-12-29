/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { ValueBox } from '@app/primitives/ValueBox';
import { WholePage } from '../../parts/WholePage';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';
import { MapBoard } from './sub-components/MapBoard';
import { MinimapBoard } from './sub-components/MinimapBoard';
import { MAP_VIEW, MINIMAP_VIEW, UNIT_PX } from './MapRoute.constants';

const MapRoute = ({ route }: RoutePageProps) => {
  const isPlaying = useStreamStore((s) => s.slices.hud !== undefined);
  const view = route === 'minimap' ? MINIMAP_VIEW : MAP_VIEW;
  const least = useMemo(() => ({ width: view.w * UNIT_PX, height: view.h * UNIT_PX }), [view]);
  const values = useMemo(() => ({ position: 'relative' as const, ...least }), [least]);
  if (!isPlaying) return null;

  return (
    <WholePage least={least}>
      <ValueBox values={values}>
        {route === 'minimap' ? <MinimapBoard /> : <MapBoard />}
      </ValueBox>
    </WholePage>
  );
};

export { MapRoute };
