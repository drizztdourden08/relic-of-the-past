/* @layer shared-hud @kind logic */
import { bakeGate } from './bake-gate';
import { bakeValue } from './bake-value';
import type { HudElementSpec } from '../../types/hud-node';
import type { Value } from '../../types/hud-value';
import type { Scope } from '../engine.type';

const bakePart = (element: HudElementSpec, scope: Scope): HudElementSpec => {
  const baked = (value: Value): Value => bakeValue(value, scope) ?? 0;
  if (element.type === 'bar') {
    const segments = element.segments === undefined ? {} : { segments: baked(element.segments) };
    return { ...element, value: baked(element.value), max: baked(element.max), ...segments };
  }
  if (element.type === 'link') {
    const dot = element.dot === undefined ? {} : { dot: baked(element.dot) };
    return { ...element, width: baked(element.width), ...dot };
  }
  if (element.type === 'hero') {
    const poses = element.poses?.map((rule) => ({ ...rule, when: bakeGate(rule.when, scope) }));
    return { ...element, zoom: baked(element.zoom), ...(poses ? { poses } : {}) };
  }
  if (element.type === 'snapshot' && element.dim !== undefined) return { ...element, dim: baked(element.dim) };
  return element;
};

export { bakePart };
