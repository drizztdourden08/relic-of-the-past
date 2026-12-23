/* @layer renderer-hud @kind component */
import { placedById, resolveValue } from '@rotp/hud';
import { HudLine } from '../../../../../primitives/HudLine';
import type { PartProps } from '../HudDrawnNode.type';
import { lineColor } from '../behavior/line-color';
import { linkPoints } from '../behavior/link-points';

const LinkArt = ({ spec, placed, surface }: PartProps<'link'>) => {
  const { nodes, scale, dataScope } = surface;
  const from = placedById(nodes, spec.from);
  const to = placedById(nodes, spec.to);
  if (!from || !to) return null;
  const { x, y } = placed.rect;

  return (
    <HudLine
      points={linkPoints(from.rect, to.rect, spec.bend).map((point) => ({ x: point.x - x, y: point.y - y }))}
      color={lineColor(spec.color)}
      width={resolveValue(spec.width, dataScope) * placed.scale}
      dot={resolveValue(spec.dot ?? 0, dataScope) * placed.scale}
      scale={scale}
    />
  );
};

export { LinkArt };
