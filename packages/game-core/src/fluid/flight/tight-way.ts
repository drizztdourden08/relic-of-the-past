/* @layer bridge-wasm @kind logic */
import type { FlightLand, FlightWay, WorldPoint } from './flight.type';
import { TIGHT_ROOM_PX } from './flight-way.constants';
import { isClearBetween } from './is-clear-between';
import { roomAround } from './room-around';

const tightWay = (land: FlightLand, { points, starts, lands }: FlightWay): WorldPoint[] => {
  const rooms = points.map((point) => Math.min(TIGHT_ROOM_PX, roomAround(land, point))), way: WorldPoint[] = points.slice(0, starts + 1);
  let at = starts;
  while (at < lands) {
    let to = lands;
    while (to > at + 1) {
      const from = points[at], end = points[to];
      if (from && end && isClearBetween(land, [from, end], Math.min(...rooms.slice(at, to + 1)))) break;
      to -= 1;
    }
    const corner = points[to];
    if (corner) way.push(corner);
    at = to;
  }
  return [...way, ...points.slice(lands + 1)];
};

export { tightWay };
