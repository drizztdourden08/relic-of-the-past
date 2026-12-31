/* @layer renderer-app @kind logic */
import { asksMore, loadOrder, missingNeeds } from '@rotp/mods';
import type { FoundMod } from '@rotp/mods';
import type { ModsState } from '@app/stores/mods-store';

const wantedMods = ({ found, about, stops }: Pick<ModsState, 'found' | 'about' | 'stops'>, on: readonly string[]): FoundMod[] => {
  const ready = on.flatMap((id) => found.flatMap((one) => (one.ok && one.id === id && stops[id] === undefined && !asksMore(one.mod.manifest, about[id]) ? [one.mod] : [])));
  return loadOrder(ready).reduce<FoundMod[]>((wanted, mod) => (missingNeeds(mod.manifest, wanted.map(({ manifest }) => manifest)).length === 0 ? [...wanted, mod] : wanted), []);
};

export { wantedMods };
