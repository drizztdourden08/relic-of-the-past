/* @layer renderer-hud @kind component */
import { HudMapSign } from '../../../../HudMapSign';
import type { PartProps } from '../HudDrawnNode.type';
import { lineColor } from '../behavior/line-color';

const MapSignArt = ({ spec, placed, surface }: PartProps<'map-sign'>) => {
  const side = Math.min(placed.rect.w, placed.rect.h) * surface.scale;

  return <HudMapSign sign={spec.sign} mark={lineColor(spec.mark)} edge={lineColor(spec.markEdge)} side={side} />;
};

export { MapSignArt };
