/* @layer bridge-wasm @kind logic */
import { sceneValue } from '../height-scene';
import type { LightScene } from '../height-scene';
import { NEAR_SIDE_PX, WAY_STEPS } from './renderer.constants';
import { LAMP_FALL } from '../gl-passes/lamp-fall.constants';
import type { PlacedLight } from './frame-light.type';
import type { StandingCast } from './renderer.type';

const isOpen = (scene: LightScene, { x: fromX, foot, ground }: StandingCast, light: PlacedLight): boolean => {
  const { width, height } = scene;
  for (let step = 1; step < WAY_STEPS; step += 1) {
    const share = step / WAY_STEPS;
    const x = Math.round(fromX + (light.x - fromX) * share), y = Math.round(foot + (light.y - foot) * share);
    if (x < 0 || y < 0 || x >= width || y >= height) continue;
    if (sceneValue(scene, 'plan', 0, [x, y]) > ground + 8 + (light.height - ground) * share) return false;
  }
  return true;
};

const reachToward = ({ way, lean, reach }: PlacedLight, x: number, y: number, away: number): number => {
  const ahead = Math.min(1, Math.max(0, (0.5 - 0.5 * (x * way[0] + y * way[1]) / away - 0.15) / 0.85));
  return reach * (1 - lean + lean * (0.26 + 0.74 * ahead * ahead * (3 - 2 * ahead)));
};

const lightAt = (scene: LightScene, cast: StandingCast, light: PlacedLight): number => {
  const x = light.x - cast.x, y = light.y - cast.foot;
  const away = Math.max(1, Math.hypot(x, y)), near = Math.max(1, away - NEAR_SIDE_PX);
  const share = (near / reachToward(light, x, y, away)) ** 2, left = 1 - share;
  return left > 0 && (light.carrier === cast.number || isOpen(scene, cast, light)) ? left * left / (1 + LAMP_FALL * share) : 0;
};

export { lightAt };
