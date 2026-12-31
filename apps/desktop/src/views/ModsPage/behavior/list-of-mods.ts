/* @layer renderer-components @kind logic */
import type { ReadMod } from '@rotp/mods';
import type { ListedMod } from './mod-list.type';

const listOfMods = (found: readonly ReadMod[], on: readonly string[]): ListedMod[] => {
  const mods = found.flatMap((one) => (one.ok ? [one.mod] : []));
  const running = on.flatMap((id) => mods.find((mod) => mod.id === id) ?? []);
  return [
    ...running.map((mod, at) => ({ mod, place: at + 1 })),
    ...mods.filter(({ id }) => !on.includes(id)).map((mod) => ({ mod, place: null })),
  ];
};

export { listOfMods };
