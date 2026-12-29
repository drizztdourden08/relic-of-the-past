/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import type { PartProps } from '../HudDrawnNode.type';
import { borderInset } from '../behavior/border-inset';
import { USUAL_SIGN } from './MapArt.constants';
import { MapInside } from './MapInside';

const MapArt = ({ spec, placed, surface }: PartProps<'map'>) => {
  const { content: { map }, dataScope, scale } = surface;
  if (!map?.[spec.view]) return null;
  const { rect, node: { style } } = placed;
  const unit = placed.scale * scale;
  const { sign = USUAL_SIGN } = spec;
  const box = { width: rect.w * scale, height: rect.h * scale, sign: resolveValue(sign, dataScope) * unit };

  return (
    <HudBox
      style={{
        position: 'absolute', inset: borderInset(style, dataScope, unit), overflow: 'hidden',
        ...radiusCss(style?.radius, dataScope, unit), ...cornerCss(style?.corner),
      }}
    >
      <MapInside spec={spec} map={map} dataScope={dataScope} box={box} />
    </HudBox>
  );
};

export { MapArt };
