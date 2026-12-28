/* @layer shared-hud @kind logic */
import type { Rect, Size } from '../../layouts/geometry.type';
import type { HudPanelSide } from '../../types/hud-menu';
import { OPPOSITE } from './beside-box.constants';
import type { BesidePlace } from './beside-box.type';

const boxOn = (side: HudPanelSide, { anchor, size, gap }: BesidePlace): Rect => {
  const across = { x: anchor.x + (anchor.w - size.w) / 2, y: anchor.y + (anchor.h - size.h) / 2 };
  if (side === 'up') return { ...size, x: across.x, y: anchor.y - gap - size.h };
  if (side === 'down') return { ...size, x: across.x, y: anchor.y + anchor.h + gap };
  if (side === 'left') return { ...size, x: anchor.x - gap - size.w, y: across.y };
  return { ...size, x: anchor.x + anchor.w + gap, y: across.y };
};

const fits = ({ x, y, w, h }: Rect, view: Size, side: HudPanelSide): boolean => (
  side === 'up' || side === 'down' ? y >= 0 && y + h <= view.h : x >= 0 && x + w <= view.w
);

const inside = (at: number, length: number, room: number): number => Math.max(0, Math.min(at, room - length));

const besideBox = (side: HudPanelSide, place: BesidePlace, view: Size): Rect => {
  const wanted = boxOn(side, place);
  const other = boxOn(OPPOSITE[side], place);
  const box = !fits(wanted, view, side) && fits(other, view, side) ? other : wanted;
  return { ...box, x: inside(box.x, box.w, view.w), y: inside(box.y, box.h, view.h) };
};

export { besideBox };
