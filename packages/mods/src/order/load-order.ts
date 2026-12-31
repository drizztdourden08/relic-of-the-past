/* @layer packages @kind logic */
import type { FoundMod } from '../read/read-mod.type';

const loadOrder = (mods: readonly FoundMod[]): FoundMod[] => {
  const placed = new Map<string, FoundMod>();
  const seen = new Set<string>();
  const place = (mod: FoundMod): void => {
    if (seen.has(mod.id)) return;
    seen.add(mod.id);
    mod.manifest.needs.forEach(({ id }) => {
      const needed = mods.find((one) => one.id === id);
      if (needed !== undefined) place(needed);
    });
    placed.set(mod.id, mod);
  };
  mods.forEach(place);
  return [...placed.values()];
};

export { loadOrder };
