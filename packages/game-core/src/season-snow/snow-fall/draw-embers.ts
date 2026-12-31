/* @layer bridge-wasm @kind logic */
import { drawGlow } from './draw-glow';
import { drawShape } from './draw-shape';
import { layerAt } from './layer-at';
import { isShownAt } from './is-shown-at';
import { EMBERS, GLOW, LAYER, SMOKE } from './snow-fall.constants';
import type { Ember, FallFrame } from './snow-fall.type';

const drawSmoke = ({ pen, zoom, seconds, night, wind }: FallFrame, { x: place, left, full }: Ember, x: number, y: number): void => {
  const age = (full - left) * SMOKE.speed;
  for (let up: number = SMOKE.from; up < Math.min(SMOKE.to, age); up += 1) {
    const aside = Math.round(Math.sin(seconds * SMOKE.sway - up * SMOKE.bend + place) * up * SMOKE.wide + up * wind.x * SMOKE.wind), share = (SMOKE.share - up * SMOKE.thins) * (1 - night) * Math.min(1, left / SMOKE.fades);
    pen.fillStyle = `rgba(${SMOKE.color},${share.toFixed(2)})`;
    pen.fillRect((x + aside) * zoom, (y - up) * zoom, zoom, zoom);
  }
};

const drawEmbers = (frame: FallFrame, embers: Ember[]): void => {
  const { zoom, seconds, night, steps, left, top } = frame;
  for (const ember of embers) {
    ember.left -= steps;
    const x = Math.floor(ember.x - left), y = Math.floor(ember.y - top);
    if (ember.left <= 0 || !isShownAt(frame, x, y) || layerAt(frame, x, y) === LAYER.body) continue;
    if (ember.isSmoking && night < SMOKE.night) drawSmoke(frame, ember, x, y);
    const heat = Math.min(1, (ember.left / ember.full) * EMBERS.bright) * (0.75 + 0.25 * Math.sin(seconds * EMBERS.beatSpeed + ember.x));
    drawGlow(frame, { x: x * zoom, y: y * zoom, rings: GLOW, strength: heat * (0.35 + 0.65 * night) });
    drawShape(frame, { x: x * zoom, y: y * zoom, shape: 1, style: `rgba(255,${Math.round(90 + 90 * heat)},${Math.round(30 + 40 * heat)},${heat.toFixed(2)})` });
  }
  embers.splice(0, embers.length, ...embers.filter((ember) => ember.left > 0));
};

export { drawEmbers };
