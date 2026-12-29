/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { HudMap } from '../../../../HudMap';
import { HudWorldMap } from '../../../../HudWorldMap';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import { USUAL_SIGN } from './MapArt.constants';
import type { PartProps } from '../HudDrawnNode.type';
import { borderInset } from '../behavior/border-inset';
import { mapLook } from '../behavior/map-look';

const MapArt = ({ spec, placed, surface }: PartProps<'map'>) => {
  const { content, dataScope, scale } = surface;
  const look = useMemo(() => mapLook(spec), [spec]);
  const world = spec.view === 'world' ? content.map?.world : null;
  const view = spec.view === 'world' ? null : content.map?.[spec.view];
  if (!view && !world) return null;
  const { rect, node: { style } } = placed;
  const unit = placed.scale * scale;
  const size = { width: rect.w * scale, height: rect.h * scale };
  const sign = resolveValue(spec.sign ?? USUAL_SIGN, dataScope) * unit;

  return (
    <HudBox
      style={{
        position: 'absolute', inset: borderInset(style, dataScope, unit), overflow: 'hidden',
        ...radiusCss(style?.radius, dataScope, unit), ...cornerCss(style?.corner),
      }}
    >
      {world && <HudWorldMap view={world} {...size} pinSize={sign} />}
      {view && (
        <HudMap
          view={view} look={look} follows={spec.view === 'around'}
          reach={resolveValue(spec.reach ?? 0, dataScope)} sign={sign} {...size}
        />
      )}
    </HudBox>
  );
};

export { MapArt };
