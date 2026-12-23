/* @layer shared-hud @kind logic */
import { bakeValue } from './bake-value';
import type { Value } from '../../types/hud-value';
import type { Scope } from '../engine.type';

const bakeFields = <T extends object>(part: T, fields: readonly string[], scope: Scope): T => {
  const values = part as Readonly<Record<string, Value | undefined>>;
  const baked = fields
    .filter((field) => values[field] !== undefined)
    .map((field) => [field, bakeValue(values[field], scope)]);
  return { ...part, ...Object.fromEntries(baked) } as T;
};

export { bakeFields };
