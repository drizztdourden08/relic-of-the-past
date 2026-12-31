/* @layer bridge-wasm @kind logic */
import type { FlightLand, FlightWay, WorldPoint } from './flight.type';
import { LEAST_ROOM_PX, TURN_REACHES, TURN_SOFTNESS } from './flight-way.constants';
import { roomAround } from './room-around';
import { softFloor } from './soft-floor';
import { withoutCovered } from './without-covered';

const averageAt = (points: readonly WorldPoint[], at: number, reach: number): WorldPoint => {
  const side = Math.min(reach, at, points.length - 1 - at), whole = side + 1, sum = { x: 0, y: 0, share: 0 };
  for (let step = -Math.floor(side); step <= side; step += 1) {
    const point = points[at + step], share = whole - Math.abs(step);
    if (!point) continue;
    sum.x += point.x * share;
    sum.y += point.y * share;
    sum.share += share;
  }
  return { x: sum.x / sum.share, y: sum.y / sum.share };
};

const landsAlong = (land: FlightLand, { points, starts, lands }: FlightWay): FlightLand[] => {
  const [first = land, last = land] = [points[0], points.at(-1)].map((end) => (end ? withoutCovered(land, end) : land));
  const landAt = (at: number): FlightLand => {
    if (at <= starts) return first;
    return at >= lands ? last : land;
  };
  return points.map((_, at) => landAt(at));
};

const smoothWay = (land: FlightLand, way: FlightWay): WorldPoint[] => {
  const { points } = way, lands = landsAlong(land, way);
  const reaches = points.map((point, at) => {
    const own = lands[at] ?? land, least = Math.min(LEAST_ROOM_PX, roomAround(own, point));
    return TURN_REACHES.find((reach) => roomAround(own, averageAt(points, at, reach)) >= least) ?? 0;
  });
  return softFloor(reaches, TURN_SOFTNESS).map((reach, at) => averageAt(points, at, reach));
};

export { smoothWay };
