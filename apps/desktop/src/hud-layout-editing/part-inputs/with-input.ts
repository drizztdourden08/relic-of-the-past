/* @layer renderer-components @kind logic */
import type { HudInputValue, HudPartSpec } from '@rotp/hud';

const withInput = (
  own: HudPartSpec['with'], name: string, value: HudInputValue | undefined,
): HudPartSpec['with'] => {
  const kept = Object.entries(own ?? {}).filter(([key]) => key !== name);
  const next = value === undefined ? kept : [...kept, [name, value] as const];
  return next.length === 0 ? undefined : Object.fromEntries(next);
};

export { withInput };
