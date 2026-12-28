/* @layer shared-asset-extraction @kind types */
type PaletteSourceTable = 'spriteMain' | 'spriteAux1' | 'spriteAux3';

type PaletteSource = { table: PaletteSourceTable; first: number; count: number; at: number };

export type { PaletteSource, PaletteSourceTable };
