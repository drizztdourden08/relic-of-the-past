/* @layer bridge-wasm @kind logic */
import { areasIn } from '../places/areas-in';
import { pictureNow } from '../places/picture-now';
import { WHOLE_CLOUD, WHOLE_VIEW, WORLD_BIT } from '../places/places.constants';
import type { PictureNow } from '../places/places.type';
import type { Flight, FlightOptions } from './create-flight.type';
import { FRAME_STEP, FRAMES_AHEAD, HEIGHT_PX } from './create-flight.constants';
import { endsOf } from './ends-of';
import type { FlightFrame, FlightLand, ViewSize } from './flight.type';
import { grownView } from './grown-view';
import { landsOnWay } from './lands-on-way';
import { planFlight } from './plan-flight';
import { viewAt } from './view-at';

const createFlight = ({ core, spots }: FlightOptions): Flight => {
  const now: { frames: readonly FlightFrame[]; lands: readonly number[]; soon: readonly number[] } = { frames: [], lands: [], soon: [] };

  const landOf = ({ rect: { width, height }, place }: PictureNow): { land: FlightLand; largest: ViewSize; high: number; cols: number; rows: number } => {
    const view = { width, height }, grown = grownView(view), largest = { width: width * grown.high, height: height * grown.high };
    return { ...grown, largest, land: { spots: spots((place & WORLD_BIT) !== 0), view, largest } };
  };

  return {
    choice: (...ask) => {
      const play = pictureNow(core), { land, largest } = landOf(play);
      now.soon = landsOnWay(planFlight(land, endsOf(play, ask)), { ...play.rect, ...largest }, play.place);
    },
    way: (...ask) => {
      const play = pictureNow(core), { land, high, cols, rows } = landOf(play);
      if (high > 1) core.call('WasmFluidGrowView', cols, rows);
      const { rect, ...grown } = pictureNow(core), beside = grown.viewX - rect.x, above = grown.viewY - rect.y;
      now.frames = planFlight(land, endsOf(play, ask));
      now.lands = landsOnWay(now.frames, rect, play.place);
      now.soon = [];
      const words = now.frames.flatMap(({ camera, player: ground, rise, scale, cloud }) =>
        [camera.x - rect.width / 2 + beside, camera.y - rect.height / 2 + above, ground.x, ground.y, rise * HEIGHT_PX, (scale * play.rect.width * WHOLE_VIEW) / rect.width, cloud * WHOLE_CLOUD].map(Math.round));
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
    soon: () => now.soon,
    end: () => { now.lands = now.soon = []; },
  };
};

export { createFlight };
