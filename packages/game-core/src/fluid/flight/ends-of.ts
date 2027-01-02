/* @layer bridge-wasm @kind logic */
import type { PictureNow } from '../places/places.type';
import { FEET } from './create-flight.constants';
import type { FlightEnd, WorldPoint } from './flight.type';

const endsOf = ({ rect, viewX, viewY }: PictureNow, [x = 0, y = 0, fromX = 0, fromY = 0, targetX = 0, targetY = 0, toX = 0, toY = 0]: readonly number[]): { start: FlightEnd; target: FlightEnd } => {
  const endOf = (stands: WorldPoint, corner: WorldPoint): FlightEnd => ({
    player: { x: stands.x + FEET.x, y: stands.y + FEET.y },
    camera: { x: corner.x - viewX + rect.x + rect.width / 2, y: corner.y - viewY + rect.y + rect.height / 2 },
  });
  return { start: endOf({ x, y }, { x: fromX, y: fromY }), target: endOf({ x: targetX, y: targetY }, { x: toX, y: toY }) };
};

export { endsOf };
