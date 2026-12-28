/* @layer renderer-components @kind logic */
import type { StudioEntry, StudioPack } from '../SpriteStudio.type';
import type { PackageRow, RowContent } from './package-rows.type';

const rowOf = (pack: StudioPack, entries: readonly StudioEntry[], content: RowContent): PackageRow => ({
  ...content,
  key: `${pack.id}/${content.target}`,
  packId: pack.id,
  packName: pack.name,
  name: entries.find((entry) => entry.id === content.target)?.name ?? content.target,
  allowed: pack.origin === 'mine' || pack.mayRepackage,
});

const packageRows = (packs: readonly StudioPack[], entries: readonly StudioEntry[]): PackageRow[] => packs.flatMap((pack) => [
  ...pack.replacements.map(({ target, cells }) => rowOf(pack, entries, { target, building: false, tiles: Object.keys(cells).length })),
  ...pack.roomPatches.map((target) => rowOf(pack, entries, { target, building: true, tiles: 0 })),
]);

export { packageRows };
