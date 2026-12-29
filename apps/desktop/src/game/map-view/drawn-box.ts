/* @layer renderer-lib @kind logic */
import type { MapRows } from '@rotp/game-data';
import type { MapBox } from '@app/compounds/HudMap';
import type { CellPoint } from './map-view.type';

const drawnBox = (rows: MapRows, corner: CellPoint): MapBox | null => {
  const drawn = rows.map((row, y) => ({ y, from: row.search(/\S/), to: row.trimEnd().length })).filter(({ from }) => from >= 0);
  const [first, last] = [drawn[0], drawn.at(-1)];
  if (!first || !last) return null;
  const left = Math.min(...drawn.map(({ from }) => from));
  const right = Math.max(...drawn.map(({ to }) => to));
  return { x: corner.x + left, y: corner.y + first.y, w: right - left, h: last.y - first.y + 1 };
};

export { drawnBox };
