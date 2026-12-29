/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { HudMap } from '../../../../HudMap';
import { HudWorldMap } from '../../../../HudWorldMap';
import { mapLook } from '../behavior/map-look';
import type { MapPictureProps } from './MapPicture.type';

const MapPicture = ({ spec, maps, reach, sign, width, height }: MapPictureProps) => {
  const look = useMemo(() => mapLook(spec), [spec]);
  if (spec.view === 'world') return maps.world ? <HudWorldMap view={maps.world} width={width} height={height} pinSize={sign} /> : null;
  const view = maps[spec.view];

  return view && (
    <HudMap view={view} look={look} follows={spec.view === 'around'} reach={reach} sign={sign} width={width} height={height} />
  );
};

export { MapPicture };
