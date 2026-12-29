/* @layer shared-hud @kind logic */
import { HEADINGS, SAME_LINE, SIDEWAYS_WEIGHT, TIE_WEIGHT } from './cursor.constants';
import { rowBetween } from './row-between';
import type { CursorMove, Heading, Measured } from './cursor.type';
import type { HudFocusNeighbours } from '../../types/hud-interact';
import type { Rect } from '../../layouts/geometry.type';
import type { HudMenuFocusable } from '../menu-view.type';

const middle = (rect: Rect, axis: 'x' | 'y'): number => (axis === 'x' ? rect.x + rect.w / 2 : rect.y + rect.h / 2);

const reach = (rect: Rect, axis: 'x' | 'y'): number => (axis === 'x' ? rect.w : rect.h) / 2;

const measured = (from: Rect, target: HudMenuFocusable, { along, sign }: Heading): Measured => {
  const across = along === 'x' ? 'y' : 'x';
  const ahead = (middle(target.rect, along) - middle(from, along)) * sign;
  const aside = Math.abs(middle(target.rect, across) - middle(from, across));
  const overlaps = aside < reach(target.rect, across) + reach(from, across) - SAME_LINE;
  return { target, ahead, overlaps, cost: ahead + aside * (overlaps ? TIE_WEIGHT : SIDEWAYS_WEIGHT) };
};

const best = (options: readonly Measured[]): Measured | null => (
  options.reduce<Measured | null>((found, one) => (found && found.cost <= one.cost ? found : one), null)
);

const cheapest = (options: readonly Measured[]): string | null => best(options)?.target.id ?? null;

const nextRow = (move: CursorMove): string | null => {
  const reached = best(move.ahead);
  if (!reached) return null;
  return cheapest(rowBetween(move, reached)) ?? reached.target.id;
};

const stepToward = (
  focused: string | null, focusables: readonly HudMenuFocusable[], direction: keyof HudFocusNeighbours,
): string | null => {
  const from = focusables.find(({ id }) => id === focused);
  if (!from) return focusables[0]?.id ?? null;
  const heading = HEADINGS[direction];
  const options = focusables.filter((one) => one !== from).map((one) => measured(from.rect, one, heading));
  const ahead = options.filter((one) => one.ahead > SAME_LINE);
  const behind = options.filter((one) => one.ahead < -SAME_LINE);
  const inLine = ({ overlaps }: Measured): boolean => overlaps;
  const alongTheRow = heading.along === 'x' ? cheapest(ahead.filter(inLine)) ?? cheapest(behind.filter(inLine)) : null;
  return alongTheRow ?? nextRow({ from: from.rect, ahead, heading }) ?? cheapest(behind.filter(inLine)) ?? cheapest(behind);
};

export { stepToward };
