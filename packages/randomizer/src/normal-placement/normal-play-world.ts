/* @layer shared-game @kind logic */
import { buildWorld } from '../world/build-world';
import { registerRules } from '../world/rules/register';
import { buildNormalPlacement } from './build-normal-placement';
import { normalWorldOptions } from './normal-world-options';
import type { NormalPlayWorld } from './normal-placement.type';

const build = (): NormalPlayWorld => {
  const world = buildWorld(normalWorldOptions({}));
  registerRules(world);
  return { world, contents: buildNormalPlacement().locations };
};

let built: NormalPlayWorld | null = null;

const normalPlayWorld = (): NormalPlayWorld => {
  built ??= build();
  return built;
};

export { normalPlayWorld };
