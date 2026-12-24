/* @layer shared-game @kind logic */
import { exportedOptionsOf } from '@drizztdourden08/brock-randomizer/archipelago';
import { rotpExportOptions } from './rotp-export-options';
import type { ExportedOption } from '@drizztdourden08/brock-randomizer/archipelago';

const rotpOptionRows = (): readonly ExportedOption[] =>
  exportedOptionsOf(rotpExportOptions());

export { rotpOptionRows };
