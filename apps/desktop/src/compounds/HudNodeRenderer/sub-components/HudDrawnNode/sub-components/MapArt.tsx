/* @layer renderer-hud @kind component */
import { useMemo } from 'react';
import { resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { HudMap } from '../../../../HudMap';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import { USUAL_SIGN } from './MapArt.constants';
import type { PartProps } from '../HudDrawnNode.type';
import { borderInset } from '../behavior/border-inset';
import { mapLook } from '../behavior/map-look';

const MapArt = ({ spec, placed, surface }: PartProps<'map'>) => {
  const { content, dataScope, scale } = surface;
  const look = useMemo(() => mapLook(spec), [spec]);
  const view = content.map?.[spec.view];
  if (!view) return null;
  const { rect, node: { style } } = placed;
  const unit = placed.scale * scale;
  const { reach = 0, sign = USUAL_SIGN } = spec;

  return (
    <HudBox
      style={{
        position: 'absolute', inset: borderInset(style, dataScope, unit), overflow: 'hidden',
        ...radiusCss(style?.radius, dataScope, unit), ...cornerCss(style?.corner),
      }}
    >
      <HudMap
        view={view} look={look} follows={spec.view === 'around'}
        reach={resolveValue(reach, dataScope)} sign={resolveValue(sign, dataScope) * unit}
        width={rect.w * scale} height={rect.h * scale}
      />
    </HudBox>
  );
};

export { MapArt };
