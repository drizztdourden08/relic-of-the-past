/* @layer renderer-components @kind logic */
import { EXTRA_ROW } from '../PadDrawing.constants';
import type { PadExtraKey, PlacedExtra } from '../PadDrawing.type';

const widthOf = ({ label }: PadExtraKey): number => label.length * EXTRA_ROW.letter + EXTRA_ROW.room;

const placeRow = (row: readonly PadExtraKey[], line: number): PlacedExtra[] => {
  const { centre, gap, step, top } = EXTRA_ROW;
  const total = row.reduce((sum, extra) => sum + widthOf(extra), 0) + gap * (row.length - 1);
  let x = centre - total / 2;
  return row.map((extra) => {
    const placed = { ...extra, x, y: top + line * step, width: widthOf(extra) };
    x += placed.width + gap;
    return placed;
  });
};

const placeExtras = (extras: readonly PadExtraKey[]): PlacedExtra[] => {
  const { perRow } = EXTRA_ROW;
  const lines = Array.from({ length: Math.ceil(extras.length / perRow) }, (_, line) => line);
  return lines.flatMap((line) => placeRow(extras.slice(line * perRow, (line + 1) * perRow), line));
};

export { placeExtras };
