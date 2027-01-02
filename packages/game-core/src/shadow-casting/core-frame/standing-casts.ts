/* @layer bridge-wasm @kind logic */
import type { LightScene } from '../height-scene';
import type { StandingCast } from '../renderer';
import type { CastView, CoreCast, Standing } from './core-frame.type';
import { DRAWN_OVER, HALF_STOREY_PX, LOW_PX, ROUND_SPRITES, STOREY_PX, STRETCH_PX, WORLD_CAST } from './core-frame.constants';
import { howUpright } from './how-upright';
import { layersOver } from './layers-over';
import { liftOf } from './lift-of';
import { neverOnOf } from './never-on-of';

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

const feetOf = ({ height, bottom, ground }: CoreCast): number => (height === 0 && ground >= 0 ? Math.min(ground, bottom + 1) : bottom + 1);

const storeyUnder = (ground: number): number => (ground < -HALF_STOREY_PX ? ground : Math.min(0, ground - STOREY_PX));

const inRoom = (cast: CoreCast, { mask }: CastView, covering: number, number: number): Standing => {
  const cover = layersOver(mask, cast, number);
  return { ground: cover.hasCoveredFeet ? storeyUnder(covering) : covering, neverOn: neverOnOf(cover, covering < -LOW_PX) };
};

const outside = ({ height, isUnder }: CoreCast, covering: number): Standing => ({ ground: covering, neverOn: height === 0 || isUnder ? DRAWN_OVER : 0 });

const standingCasts = (casts: readonly CoreCast[], view: CastView, scene: LightScene): StandingCast[] =>
  casts.flatMap((cast, at) => {
    const { height, left, right, top, bottom, ground, ovalLeft, ovalRight } = cast;
    if (right < left) return [];
    const hasOval = ovalRight > ovalLeft, from = hasOval ? ovalLeft : left, to = hasOval ? ovalRight : right;
    const middle = (from + to + 1) / 2, x = view.left + middle, foot = view.top + (ground >= 0 ? ground : bottom + 1 + height);
    const covering = groundUnder(scene, x, foot), isInWater = view.isRoom !== true && isWaterAt(scene, x, foot - 2);
    const { ground: standsOn, neverOn } = view.isRoom === true ? inRoom(cast, view, covering, at + 1) : outside(cast, covering);
    return [{
      number: at + 1, x, foot, ground: standsOn, neverOn, halfWidth: Math.max(middle - left, right + 1 - middle), girth: (to - from + 1) / 2, lowest: view.top + lowestOf(cast), height, top: view.top + top,
      upright: howUpright(cast, isInWater), base: view.top + feetOf(cast), lift: liftOf(cast, isInWater), isRound: cast.kind === WORLD_CAST && ROUND_SPRITES.has(cast.id),
      isHidden: cast.isHidden,
    }];
  });

export { standingCasts };
