/* @layer shared-game @kind types */
import type { PaletteSource } from '@rotp/asset-extraction';

type TargetPalette = {
  id: string;
  row: number;
  label: string;
  followsGame: boolean;
  source: PaletteSource;
  more?: PaletteSource[];
  everyRow?: boolean;
};

export type { TargetPalette };
