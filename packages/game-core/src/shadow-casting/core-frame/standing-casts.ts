/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { StandingCast } from '../renderer';
import type { CoreCast } from './core-frame.type';

const groundUnder = ({ width, height, surface }: LightScene, x: number, y: number): number => {
  const col = Math.min(width - 1, Math.max(0, Math.round(x))), row = Math.min(height - 1, Math.max(0, Math.round(y)));
  const cell = (row * width + col) * 4;
  return (surface[cell + 1] ?? 0) - (surface[cell] ?? 0);
};

const standingCasts = (casts: readonly CoreCast[], view: { left: number; top: number }, scene: LightScene): StandingCast[] =>
  casts.flatMap(({ height, left, right, top, bottom, ground }, at) => {
    if (right < left) return [];
    const x = view.left + (left + right + 1) / 2, foot = view.top + (ground >= 0 ? ground : bottom + 1 + height);
    return [{ number: at + 1, x, foot, ground: groundUnder(scene, x, foot), halfWidth: (right - left + 1) / 2, height, top: view.top + top }];
  });

export { standingCasts };
