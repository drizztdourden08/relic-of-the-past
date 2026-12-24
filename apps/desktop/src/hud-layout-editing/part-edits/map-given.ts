/* @layer renderer-components @kind logic */
import { mapUses } from './map-uses';
import type { HudPartSpec } from '@rotp/hud';

type Given = NonNullable<HudPartSpec['with']>;

const mapGiven = <T>(value: T, name: string, change: (given: Given) => Given): T =>
  mapUses(value, name, ({ with: given = {}, ...use }) => {
    const next = change(given);
    return Object.keys(next).length > 0 ? { ...use, with: next } : use;
  });

export { mapGiven };
