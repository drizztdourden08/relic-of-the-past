/* @layer bridge-wasm @kind logic */
import { areasIn } from '../places/areas-in';
import { pictureNow } from '../places/picture-now';
import { WORLD_BIT } from '../places/places.constants';
import type { Flight, FlightOptions } from './create-flight.type';
import { FEET, FRAME_STEP, FRAMES_AHEAD, HEIGHT_PX, WHOLE } from './create-flight.constants';
import type { FlightEnd, FlightFrame, WorldPoint } from './flight.type';
import { planFlight } from './plan-flight';

const createFlight = ({ core, spots }: FlightOptions): Flight => {
  const now: { frames: readonly FlightFrame[] } = { frames: [] };

  return {
    way: ({ player, view, target, targetView }) => {
      const { rect, viewX, viewY, place } = pictureNow(core), { width, height } = rect, beside = viewX - rect.x, above = viewY - rect.y;
      const endOf = (stands: WorldPoint, corner: WorldPoint): FlightEnd => ({
        player: { x: stands.x + FEET.x, y: stands.y + FEET.y }, camera: { x: corner.x - beside + width / 2, y: corner.y - above + height / 2 },
      });
      const land = { spots: spots((place & WORLD_BIT) !== 0), view: { width, height }, largest: { width, height } };
      now.frames = planFlight(land, { start: endOf(player, view), target: endOf(target, targetView) });
      const words = now.frames.flatMap(({ camera, player: ground, rise, scale, cloud }) =>
        [camera.x - width / 2 + beside, camera.y - height / 2 + above, ground.x, ground.y, rise * HEIGHT_PX, scale * WHOLE, cloud * WHOLE].map(Math.round));
      const at = core.call('WasmFluidWayBuffer'), memory = core.bytes();
      new Int32Array(memory.buffer, memory.byteOffset + at, words.length).set(words);
      return now.frames.length;
    },
    ahead: ({ rect, place, flightAt }) => {
      const steps = Array.from({ length: FRAMES_AHEAD / FRAME_STEP }, (_, step) => now.frames[flightAt + step * FRAME_STEP]);
      const areas = steps.flatMap((frame) => (frame ? areasIn({ ...rect, x: frame.camera.x - rect.width / 2, y: frame.camera.y - rect.height / 2 }, place) : []));
      return [...new Set(areas)];
    },
  };
};

export { createFlight };
