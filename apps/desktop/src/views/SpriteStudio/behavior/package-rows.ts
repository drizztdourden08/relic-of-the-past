/* @layer renderer-components @kind logic */
import type { StudioEntry, StudioPack } from '../SpriteStudio.type';

type PackageRow = { key: string; packId: string; packName: string; target: string; name: string; pictures: number; allowed: boolean };

const rowOf = (pack: StudioPack, target: string, entries: readonly StudioEntry[], pictures: number): PackageRow => ({
  key: `${pack.id}/${target}`,
  packId: pack.id,
  packName: pack.name,
  target,
  name: entries.find((entry) => entry.id === target)?.name ?? target,
  pictures,
  allowed: pack.origin === 'mine' || pack.mayRepackage,
});

const packageRows = (packs: readonly StudioPack[], entries: readonly StudioEntry[]): PackageRow[] => packs.flatMap((pack) => [
  ...pack.replacements.map((replacement) => rowOf(pack, replacement.target, entries, Object.keys(replacement.cells).length)),
  ...pack.roomPatches.map((patch) => rowOf(pack, patch, entries, 0)),
]);

export { packageRows };
