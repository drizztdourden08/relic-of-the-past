/* @layer shared-asset-extraction @kind types */
import type { CellSource } from './cell-source.type';
import type { PaletteSource } from './palette-source.type';

type TargetArtCell = { id: string; source: CellSource };

type TargetArtPalette = { id: string; source: PaletteSource; more?: readonly PaletteSource[] };

type TargetArt = { cells: readonly TargetArtCell[]; palettes: readonly TargetArtPalette[] };

type ExtractedCell = { id: string; pixels: Uint8Array | null };

type ExtractedPalette = { id: string; at: number; colors: string[] };

type ExtractedTarget = { cells: ExtractedCell[]; palettes: ExtractedPalette[] };

export type { ExtractedCell, ExtractedPalette, ExtractedTarget, TargetArt, TargetArtCell, TargetArtPalette };
