/* @layer shared-hud @kind logic */
import { paddedArea } from '../flow';
import { resolveGap } from '../resolve-box';
import { goRound } from './go-round';
import { scrolled } from './scrolled';
import type { HudContainer } from '../../types/hud-node';
import type { MeasureContext } from '../engine.type';
import type { ChildBox } from '../place-flow.type';
import type { Rect } from '../../layouts/geometry.type';

const inView = (node: HudContainer, flowed: ChildBox[], frame: { box: Rect; unit: number }, ctx: MeasureContext): ChildBox[] => {
  const { scroll, padding } = node;
  const { box, unit } = frame;
  if (!scroll) return flowed;
  const area = paddedArea(padding, box, unit);
  const cursor = ctx.menu?.cursor;
  if (scroll === 'x' || scroll === 'y') return scrolled(flowed, area, scroll, cursor);
  const axis = scroll === 'round-x' ? 'x' : 'y';
  return goRound(flowed, { area, axis, cursor, gap: resolveGap(node, ctx)[axis] * unit });
};

export { inView };
