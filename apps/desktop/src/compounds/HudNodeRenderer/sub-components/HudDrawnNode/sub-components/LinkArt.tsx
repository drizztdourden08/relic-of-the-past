/* @layer renderer-hud @kind component */
import { placedById, resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { HudLine } from '../../../../../primitives/HudLine';
import type { PartProps } from '../HudDrawnNode.type';
import { lineColor } from '../behavior/line-color';
import { leaderPoints } from '../behavior/leader-points';
import { linkPoints } from '../behavior/link-points';
import { pieceLine } from '../behavior/piece-line';
import { usePieceSpot } from '../behavior/usePieceSpot';
import { LINE_FADE } from './LinkArt.constants';

const LinkArt = ({ spec, placed, surface }: PartProps<'link'>) => {
  const { nodes, scale, dataScope, content } = surface;
  const { spot, isGone } = usePieceSpot(spec, surface);
  const from = placedById(nodes, spec.from);
  const to = placedById(nodes, spec.to);
  if (!from || !to) return null;
  const { x, y } = placed.rect;
  const plain = spot ? pieceLine(from.rect, spot, spec.bend) : linkPoints(from.rect, to.rect, spec.bend);
  const points = spec.slot === undefined
    ? plain
    : leaderPoints({ placed, nodes, pad: to, controller: content.controller, dataScope });
  if (points.length === 0) return null;

  const line = (
    <HudLine
      points={points.map((point) => ({ x: point.x - x, y: point.y - y }))}
      color={lineColor(spec.color)}
      width={resolveValue(spec.width, dataScope) * placed.scale}
      dot={resolveValue(spec.dot ?? 0, dataScope) * placed.scale}
      scale={scale}
    />
  );
  if (spec.piece === undefined) return line;
  const opacity = isGone ? resolveValue(spec.faint ?? 0, dataScope) : 1;
  return <HudBox style={{ opacity, transition: LINE_FADE }}>{line}</HudBox>;
};

export { LinkArt };
