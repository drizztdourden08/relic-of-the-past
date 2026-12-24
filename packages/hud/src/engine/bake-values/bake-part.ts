/* @layer shared-hud @kind logic */
import { bakeFields } from './bake-fields';
import { bakeGate } from './bake-gate';
import { PART_VALUES, POSE_VALUES } from './bake-part.constants';
import type { HudElementSpec } from '../../types/hud-node';
import type { Scope } from '../engine.type';

const bakePart = (element: HudElementSpec, scope: Scope): HudElementSpec => {
  const baked = bakeFields(element, PART_VALUES[element.type] ?? [], scope);
  if (baked.type !== 'hero' || !baked.poses) return baked;
  const poses = baked.poses.map((rule) => ({ ...bakeFields(rule, POSE_VALUES, scope), when: bakeGate(rule.when, scope) }));
  return { ...baked, poses };
};

export { bakePart };
