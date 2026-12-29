/* @layer shared-hud @kind logic */
import { ROW_REACH, SAME_LINE } from './cursor.constants';
import type { CursorMove, Measured } from './cursor.type';
import type { Rect } from '../../layouts/geometry.type';

const isPast = (one: Rect, other: Rect, { along, sign }: CursorMove['heading']): boolean => {
  const size = along === 'x' ? 'w' : 'h';
  const [first, second] = sign === 1 ? [other, one] : [one, other];
  return first[along] + first[size] <= second[along] + SAME_LINE;
};

const isBeside = (one: Rect, from: Rect, { along }: CursorMove['heading']): boolean => {
  const [across, size] = along === 'x' ? ['y', 'h'] as const : ['x', 'w'] as const;
  const gap = Math.max(one[across] - from[across] - from[size], from[across] - one[across] - one[size]);
  return gap <= from[size] * ROW_REACH;
};

const rowBetween = ({ from, ahead, heading }: CursorMove, reached: Measured): readonly Measured[] => {
  const between = ahead.filter(({ target: { rect } }) => (
    isPast(rect, from, heading) && isPast(reached.target.rect, rect, heading) && isBeside(rect, from, heading)
  ));
  const next = Math.min(...between.map((one) => one.ahead));
  return between.filter((one) => one.ahead - next <= SAME_LINE);
};

export { rowBetween };
