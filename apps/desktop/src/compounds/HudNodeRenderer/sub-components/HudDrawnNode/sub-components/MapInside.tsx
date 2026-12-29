/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { resolveValue } from '@rotp/hud';
import { HudMap } from '../../../../HudMap';
import { HudWorldMap } from '../../../../HudWorldMap';
import type { MapInsideProps } from '../HudDrawnNode.type';
import { mapLook } from '../behavior/map-look';

const MapInside = ({ spec, map, dataScope, box }: MapInsideProps) => {
  const look = useMemo(() => mapLook(spec), [spec]);
  if (spec.view === 'world') {
    return map.world ? <HudWorldMap view={map.world} width={box.width} height={box.height} pinSize={box.sign} /> : null;
  }
  const view = map[spec.view];
  const { reach = 0 } = spec;
  return view && <HudMap {...box} view={view} look={look} follows={spec.view === 'around'} reach={resolveValue(reach, dataScope)} />;
};

export { MapInside };
