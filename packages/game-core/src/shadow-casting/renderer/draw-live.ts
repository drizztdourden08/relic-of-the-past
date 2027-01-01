/* @layer bridge-wasm @kind logic */
import { lampSways } from '../flame-sway';
import { fitFineLayer } from '../gl-passes';
import { drawShades } from './draw-shades';
import { drawnOf } from './drawn-of';
import { fadeStep } from './fade-step';
import { fireLists } from './fire-lists';
import { liveLights } from './live-lights';
import { LIVE_LIMIT, LIVE_SCALE, NO_TOP, TOP_SOFTNESS } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, LiveLights, ShownPlace } from './renderer.type';
import { placeScissor } from './place-scissor';

const lightLists = ({ lights, channels }: LiveLights) => {
  const places = new Float32Array(LIVE_LIMIT * 4), colors = new Float32Array(LIVE_LIMIT * 4), ways = new Float32Array(LIVE_LIMIT * 4);
  for (const [at, { x, y, height, reach, color, way, lean, isFixed, isWindow, top }] of lights.slice(0, LIVE_LIMIT).entries()) {
    places.set([x, y, height, isWindow ? -reach : reach], at * 4);
    colors.set([...color, isFixed ? 1 : 0], at * 4);
    const direction = isFixed ? [top ?? NO_TOP[0], TOP_SOFTNESS] : way;
    ways.set([...direction, lean, channels[at] ?? -1], at * 4);
  }
  return { u_lights: places, u_colors: colors, u_ways: ways };
};

const drawLive = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[]): void => {
  const { gl, layers, passes, quality } = renderer;
  const { width, height } = frame.view;
  const target = layers.live = fitFineLayer(gl, layers.live, Math.round(width * LIVE_SCALE[quality]), Math.round(height * LIVE_SCALE[quality]));
  for (const [at, part] of shown.entries()) {
    const picks = renderer.picks[at];
    if (!picks) continue;
    const sways = frame.flame.amount > 0 ? lampSways(part.scene.lamps, frame.flame) : [];
    const live = liveLights(part, frame.lights, { quality, picks, step: fadeStep(picks, frame.time), hour: frame.clock.hour });
    drawShades(renderer, frame, part, live.pairs);
    const scissor = at === 0 ? undefined : placeScissor(part, frame, target, false);
    if (scissor === null || !layers.shades || !layers.moreShades) continue;
    const { slot, scene, place } = part, fires = fireLists(part, frame, sways);
    passes.live.run({
      target, scissor, box: [0, 0, width, height],
      textures: { u_surface: slot.textures.surface, u_plan: slot.textures.plan, u_shades: layers.shades.texture, u_moreShades: layers.moreShades.texture },
      vectors: { u_size: [scene.width, scene.height], u_view: [place.left, place.top], u_frame: [width, height], u_drawn: drawnOf(frame) },
      ints: { u_count: Math.min(LIVE_LIMIT, live.lights.length), u_fireCount: fires.count }, lists: { ...lightLists(live), ...fires.lists },
    });
  }
};

export { drawLive };
