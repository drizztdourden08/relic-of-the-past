/* @layer renderer-hud @kind logic */
import type { HudElementSpec } from '@rotp/hud';
import { COLOUR_KEYS } from './drawing.constants';
import { recolour } from './recolour';

const recolourElement = (spec: HudElementSpec, palette: Readonly<Record<string, string>> | undefined): HudElementSpec => {
  if (!palette) return spec;
  return Object.fromEntries(
    Object.entries(spec).map(([key, value]) => [key, COLOUR_KEYS.has(key) ? recolour(value as unknown, palette) : value]),
  ) as unknown as HudElementSpec;
};

export { recolourElement };
