/* @layer shared-hud @kind logic */
import type { HudInputValue, HudPart, HudPartSpec } from '../../types/hud-part';
import type { GivenInputs } from './with-parts.type';

const readInputs = ({ inputs = {} }: HudPart, given: HudPartSpec['with'] = {}): GivenInputs | null => {
  const values = new Map<string, HudInputValue>();
  for (const [name, input] of Object.entries(inputs)) {
    const value = Object.hasOwn(given, name) ? given[name] ?? null : input.default;
    if (value === undefined) return null;
    values.set(name, value);
  }
  return values;
};

export { readInputs };
