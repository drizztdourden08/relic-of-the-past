/* @layer bridge-wasm @kind logic */
import { EDGE_OF_VIEW, ORIGIN } from './flight.constants';
import type { FlightEnd, ViewSize, WorldPoint } from './flight.type';
import { CATCH_UP } from './flight-frames.constants';
import { lengthsOf } from './lengths-of';
import { softStep } from '../../seasons/season-calendar';

const held = (value: number, most: number): number => Math.min(most, Math.max(-most, value));

const reachOf = ({ player, camera }: FlightEnd, view: ViewSize): number =>
  CATCH_UP * Math.max(view.width / 2 - EDGE_OF_VIEW.x, view.height / 2 - EDGE_OF_VIEW.y, Math.hypot(player.x - camera.x, player.y - camera.y));

const asideOf = ({ player }: FlightEnd, camera: WorldPoint, share: number): WorldPoint => ({ x: (player.x - camera.x) * share, y: (player.y - camera.y) * share });

const inView = (camera: WorldPoint, aside: WorldPoint, { view, scale }: { view: ViewSize; scale: number }): WorldPoint => ({
  x: camera.x + held(aside.x, (view.width / 2) * scale - EDGE_OF_VIEW.x / 2),
  y: camera.y + held(aside.y, (view.height / 2) * scale - EDGE_OF_VIEW.y / 2),
});

const playersAlong = (cameras: readonly WorldPoint[], scales: readonly number[], { start, target, view }: { start: FlightEnd; target: FlightEnd; view: ViewSize }): WorldPoint[] => {
  const lengths = Array.from(lengthsOf(cameras)), wholeLength = lengths.at(-1) ?? 0, startReach = reachOf(start, view), targetReach = reachOf(target, view);
  return lengths.map((gone, at) => {
    const { [at]: camera = ORIGIN } = cameras, { [at]: scale = 1 } = scales;
    const fromStart = asideOf(start, camera, 1 - softStep(gone / startReach)), toTarget = asideOf(target, camera, 1 - softStep((wholeLength - gone) / targetReach));
    return inView(camera, { x: fromStart.x + toTarget.x, y: fromStart.y + toTarget.y }, { view, scale });
  });
};

export { playersAlong };
