/* @layer renderer-app @kind logic */
import type { FoundMod, ReadMod } from '@rotp/mods';
import type { ModStop } from '@app/stores/mods-store';

const wantedMods = (found: readonly ReadMod[], on: readonly string[], stops: Readonly<Record<string, ModStop>>): FoundMod[] =>
  found.flatMap((one) => (one.ok && on.includes(one.id) && stops[one.id] === undefined ? [one.mod] : []));

export { wantedMods };
