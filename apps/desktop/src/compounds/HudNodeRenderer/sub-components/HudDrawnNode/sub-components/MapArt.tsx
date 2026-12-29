/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { cornerCss } from '../../../behavior/corner-css';
import { radiusCss } from '../../../behavior/radius-css';
import { USUAL_SIGN } from './MapArt.constants';
import type { PartProps } from '../HudDrawnNode.type';
import { borderInset } from '../behavior/border-inset';
import { MapPicture } from './MapPicture';

const MapArt = ({ spec, placed, surface }: PartProps<'map'>) => {
  const { content: { map }, dataScope, scale } = surface;
  if (!map?.[spec.view]) return null;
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
      <MapPicture
        spec={spec} maps={map} width={rect.w * scale} height={rect.h * scale}
        reach={resolveValue(reach, dataScope)} sign={resolveValue(sign, dataScope) * unit}
      />
    </HudBox>
  );
};

export { MapArt };
