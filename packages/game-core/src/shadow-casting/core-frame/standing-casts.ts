/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { StandingCast } from '../renderer';
import type { CoreCast } from './core-frame.type';
import { STRETCH_PX } from './core-frame.constants';
import { howUpright } from './how-upright';

const groundUnder = ({ width, height, surface }: LightScene, x: number, y: number): number => {
  const col = Math.min(width - 1, Math.max(0, Math.round(x))), row = Math.min(height - 1, Math.max(0, Math.round(y)));
  const cell = (row * width + col) * 4;
  return (surface[cell + 1] ?? 0) - Math.max(0, surface[cell] ?? 0);
};

const isWaterAt = ({ width, height, marks }: LightScene, x: number, y: number): boolean => {
  const col = Math.round(x), row = Math.round(y);
  return col >= 0 && row >= 0 && col < width && row < height && (marks[(row * width + col) * 4 + 2] ?? 0) > 0;
};

const lowestOf = ({ height, bottom, ground }: CoreCast): number => {
  const foot = ground >= 0 ? ground : bottom + 1 + height;
  return height === 0 && foot - bottom - 1 <= STRETCH_PX ? Math.min(foot, bottom + 1) : foot;
};

const standingCasts = (casts: readonly CoreCast[], view: { left: number; top: number }, scene: LightScene): StandingCast[] =>
  casts.flatMap((cast, at) => {
    const { height, left, right, top, bottom, ground, ovalLeft, ovalRight } = cast;
    if (right < left) return [];
    const hasOval = ovalRight > ovalLeft, from = hasOval ? ovalLeft : left, to = hasOval ? ovalRight : right;
    const middle = (from + to + 1) / 2, x = view.left + middle, foot = view.top + (ground >= 0 ? ground : bottom + 1 + height);
    return [{
      number: at + 1, x, foot, ground: groundUnder(scene, x, foot), halfWidth: Math.max(middle - left, right + 1 - middle), girth: (to - from + 1) / 2, lowest: view.top + lowestOf(cast), height, top: view.top + top,
      upright: howUpright(cast, isWaterAt(scene, x, foot - 2)),
    }];
  });

export { standingCasts };
