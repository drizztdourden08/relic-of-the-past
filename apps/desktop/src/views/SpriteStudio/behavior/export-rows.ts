/* @layer renderer-components @kind logic */
import type { StudioEntry, StudioPack } from '../SpriteStudio.type';

type ExportRow = { id: string; name: string; building: boolean; changed: number; total: number; palettes: number };

const exportRows = (pack: StudioPack, entries: readonly StudioEntry[]): ExportRow[] => {
  const nameOf = (id: string): string => entries.find((entry) => entry.id === id)?.name ?? id;
  const sprites = pack.replacements.map((replacement): ExportRow => ({
    id: replacement.target,
    name: nameOf(replacement.target),
    building: false,
    changed: Object.keys(replacement.cells).length,
    total: entries.find((entry) => entry.id === replacement.target)?.target?.cells.length ?? 0,
    palettes: Object.keys(replacement.palettes).length,
  }));
  const buildings = pack.roomPatches.map((id): ExportRow => ({ id, name: nameOf(id), building: true, changed: 0, total: 0, palettes: 0 }));
  return [...sprites, ...buildings];
};

export { exportRows };
export type { ExportRow };
