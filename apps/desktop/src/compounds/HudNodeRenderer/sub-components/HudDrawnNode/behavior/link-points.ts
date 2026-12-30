/* @layer renderer-hud @kind logic */
import type { HudLinkSpec, Rect } from '@rotp/hud';
import type { LinePoint } from '../HudDrawnNode.type';

const middleOf = ({ x, y, w, h }: Rect): LinePoint => ({ x: x + w / 2, y: y + h / 2 });

const linkPoints = (from: Rect, to: Rect, bend: HudLinkSpec['bend'], turnBefore = Infinity): LinePoint[] => {
  const a = middleOf(from);
  const b = middleOf(to);
  const gapX = Math.abs(b.x - a.x) - (from.w + to.w) / 2;
  const gapY = Math.abs(b.y - a.y) - (from.h + to.h) / 2;
  const runsAcross = gapX >= gapY;
  const sideX = runsAcross ? Math.sign(b.x - a.x) : 0;
  const sideY = runsAcross ? 0 : Math.sign(b.y - a.y);
  const start = { x: a.x + (sideX * from.w) / 2, y: a.y + (sideY * from.h) / 2 };
  const end = { x: b.x - (sideX * to.w) / 2, y: b.y - (sideY * to.h) / 2 };
  if (bend !== 'elbow') return [start, end];
  const turn = { x: Math.min((start.x + end.x) / 2, turnBefore), y: (start.y + end.y) / 2 };
  return runsAcross
    ? [start, { x: turn.x, y: start.y }, { x: turn.x, y: end.y }, end]
    : [start, { x: start.x, y: turn.y }, { x: end.x, y: turn.y }, end];
};

export { linkPoints };
