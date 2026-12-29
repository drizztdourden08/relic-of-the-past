/* @layer bridge-wasm @kind logic */
import type { Box, PassTarget } from '../gl-passes';
import type { LightFrame, ShownPlace } from './renderer.type';

const placeScissor = ({ scene, place }: ShownPlace, { view }: LightFrame, target: PassTarget, isFlipped: boolean): Box | null => {
  const across = target.width / view.width, down = target.height / view.height;
  const left = Math.max(0, Math.round(-place.left * across)), right = Math.min(target.width, Math.round((scene.width - place.left) * across));
  const top = Math.max(0, Math.round(-place.top * down)), bottom = Math.min(target.height, Math.round((scene.height - place.top) * down));
  return right > left && bottom > top ? [left, isFlipped ? target.height - bottom : top, right - left, bottom - top] : null;
};

export { placeScissor };
