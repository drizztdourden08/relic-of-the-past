/* @layer renderer-components @kind logic */
import { fitsKind } from './fits-kind';
import { starterGiven } from './starter-given';
import type { HudPart, HudPartSpec } from '@rotp/hud';

const carriedGiven = (part: HudPart | undefined, own: HudPartSpec['with'] = {}): HudPartSpec['with'] => {
  const kept = Object.entries(own).filter(([name, value]) => {
    const input = part?.inputs?.[name];
    return input !== undefined && fitsKind(input.kind, value);
  });
  return starterGiven(part ?? null, Object.fromEntries(kept));
};

export { carriedGiven };
