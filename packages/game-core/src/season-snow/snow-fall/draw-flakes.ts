/* @layer bridge-wasm @kind logic */
import { drawGlow } from './draw-glow';
import { drawShape } from './draw-shape';
import { flakePlace } from './flake-place';
import { moveFlake } from './move-flake';
import { newFlake } from './new-flake';
import { EMBERS, FILM_CELLS, FULL_FALL, GLOW, SHARES, TONES } from './snow-fall.constants';
import type { Ember, FallFrame, Flake } from './snow-fall.type';

interface FlakeSky {
  flakes: Flake[];
  embers: Ember[];
  dice: () => number;
}

const styleOf = ({ scene: { cover }, night }: FallFrame, { tone, shape, z }: Flake): string => {
  const share = (shape === 1 ? SHARES.small : SHARES.large) * Math.min(1, (z + 2) / SHARES.nearGround);
  const color = cover === 'ash'
    ? TONES.ash.map((value) => value * (1 - night * TONES.ashDim) * (TONES.ashLeast + tone * TONES.ashMore))
    : TONES.snow.map((value, at) => value - night * (TONES.snowNight[at] ?? 0));
  return `rgba(${color.map(Math.round).join(',')},${share.toFixed(2)})`;
};

const drawFlake = (frame: FallFrame, flake: Flake): void => {
  const { zoom, left, top, seconds, night } = frame, x = Math.round((flake.x - left) * zoom), y = Math.round((flake.y - flake.z - top) * zoom);
  if (!flake.isHot) {
    drawShape(frame, x, y, flake.shape, styleOf(frame, flake));
    return;
  }
  const heat = 0.7 + 0.3 * Math.sin(seconds * 11 + flake.turn * 3);
  drawGlow(frame, x, y, GLOW, heat * (0.35 + 0.65 * night));
  drawShape(frame, x, y, 1, `rgba(255,${Math.round(150 * heat)},${Math.round(60 * heat)},1)`);
};

const leaveEmber = ({ embers, dice }: FlakeSky, { isHot, x, y, z }: Flake): void => {
  if (!isHot || embers.length >= EMBERS.most) return;
  const full = (EMBERS.least + dice() * EMBERS.more) * EMBERS.longer;
  embers.push({ x, y: y - Math.max(0, z), left: full, full, isSmoking: dice() < EMBERS.smokes });
};

const drawFlakes = (frame: FallFrame, sky: FlakeSky): void => {
  const { flakes, dice } = sky, { scene: { amount }, width, height } = frame, wanted = Math.round(amount * FULL_FALL * ((width * height) / FILM_CELLS)), isFirst = flakes.length === 0;
  while (flakes.length < wanted) flakes.push(newFlake(frame, dice, isFirst));
  for (const flake of flakes) {
    moveFlake(flake, frame);
    const place = flakePlace(frame, flake);
    if (place === 'seen') drawFlake(frame, flake);
    if (place === 'landed') leaveEmber(sky, flake);
    if (place === 'landed' || place === 'out') Object.assign(flake, newFlake(frame, dice, false));
  }
  if (flakes.length > wanted) flakes.length = wanted;
};

export { drawFlakes };
export type { FlakeSky };
