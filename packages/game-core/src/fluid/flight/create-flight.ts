/* @layer bridge-wasm @kind logic */
import { areasIn } from '../places/areas-in';
import { pictureNow } from '../places/picture-now';
import { WHOLE_VIEW, WORLD_BIT } from '../places/places.constants';
import type { Flight, FlightOptions } from './create-flight.type';
import { FEET, FRAME_STEP, FRAMES_AHEAD, HEIGHT_PX } from './create-flight.constants';
import type { FlightEnd, FlightFrame, WorldPoint } from './flight.type';
import { grownView } from './grown-view';
import { landsOnWay } from './lands-on-way';
import { planFlight } from './plan-flight';
import { viewAt } from './view-at';

const createFlight = ({ core, spots }: FlightOptions): Flight => {
  const now: { frames: readonly FlightFrame[]; lands: readonly number[] } = { frames: [], lands: [] };

  return {
    way: (...[x = 0, y = 0, viewX = 0, viewY = 0, targetX = 0, targetY = 0, targetViewX = 0, targetViewY = 0]) => {
      const play = pictureNow(core), size = { width: play.rect.width, height: play.rect.height };
      const endOf = (stands: WorldPoint, corner: WorldPoint): FlightEnd => ({
        player: { x: stands.x + FEET.x, y: stands.y + FEET.y },
        camera: { x: corner.x - play.viewX + play.rect.x + size.width / 2, y: corner.y - play.viewY + play.rect.y + size.height / 2 },
      });
      const { cols, rows, high } = grownView(size);
      if (high > 1) core.call('WasmFluidGrowView', cols, rows);
      const { rect, ...grown } = pictureNow(core), beside = grown.viewX - rect.x, above = grown.viewY - rect.y;
      const land = { spots: spots((play.place & WORLD_BIT) !== 0), view: size, largest: { width: size.width * high, height: size.height * high } };
      now.frames = planFlight(land, { start: endOf({ x, y }, { x: viewX, y: viewY }), target: endOf({ x: targetX, y: targetY }, { x: targetViewX, y: targetViewY }) });
      now.lands = landsOnWay(now.frames, rect, play.place);
      const words = now.frames.flatMap(({ camera, player: ground, rise, scale, cloud }) =>
        [camera.x - rect.width / 2 + beside, camera.y - rect.height / 2 + above, ground.x, ground.y, rise * HEIGHT_PX, (scale / high) * WHOLE_VIEW, cloud * WHOLE_VIEW].map(Math.round));
      const at = core.call('WasmFluidWayBuffer'), memory = core.bytes();
      new Int32Array(memory.buffer, memory.byteOffset + at, words.length).set(words);
      return now.frames.length;
    },
    ahead: ({ rect, place, flightAt }) => {
      const steps = Array.from({ length: FRAMES_AHEAD / FRAME_STEP }, (_, step) => now.frames[flightAt + step * FRAME_STEP]);
      const areas = steps.flatMap((frame) => (frame ? areasIn(viewAt(frame, rect), place) : []));
      return [...new Set(areas)];
    },
    lands: () => now.lands,
    end: () => { now.lands = []; },
  };
};

export { createFlight };
