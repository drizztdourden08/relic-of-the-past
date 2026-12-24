/* @layer renderer-components @kind logic */
import { starterInput } from './starter-input';
import type { HudPart, HudPartSpec } from '@rotp/hud';

const starterGiven = (part: HudPart | null, own: HudPartSpec['with'] = {}): HudPartSpec['with'] => {
  const missing = Object.entries(part?.inputs ?? {})
    .filter(([name, input]) => input.default === undefined && !Object.hasOwn(own, name));
  const given = { ...own, ...Object.fromEntries(missing.map(([name, { kind }]) => [name, starterInput(kind)])) };
  return Object.keys(given).length > 0 ? given : undefined;
};

export { starterGiven };
