/* @layer bridge-wasm @kind logic */
import type { FlightEnd, FlightLand, FlightWay } from './flight.type';
import { BOW, WAY_POINTS, WORLD_MIDDLE } from './flight-way.constants';
import { insideWorld } from './inside-world';

const openWay = (land: FlightLand, { start, target }: { start: FlightEnd; target: FlightEnd }): FlightWay => {
  const from = start.camera, along = { x: target.camera.x - from.x, y: target.camera.y - from.y }, length = Math.max(1, Math.hypot(along.x, along.y));
  const aside = { x: -along.y / length, y: along.x / length };
  const isInwards = (WORLD_MIDDLE - from.x - along.x / 2) * aside.x + (WORLD_MIDDLE - from.y - along.y / 2) * aside.y > 0;
  const bow = Math.min(BOW.most, length * BOW.share) * (isInwards ? 1 : -1), most = WAY_POINTS - 1;
  const points = Array.from({ length: WAY_POINTS }, (_, step) => {
    const at = step / most, out = 4 * at * (1 - at) * bow;
    return insideWorld({ x: from.x + along.x * at + aside.x * out, y: from.y + along.y * at + aside.y * out }, land.view);
  });
  return { points, starts: 0, lands: most };
};

export { openWay };
