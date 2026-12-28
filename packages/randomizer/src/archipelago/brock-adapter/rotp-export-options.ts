/* @layer shared-game @kind logic */
import { optionCatalog } from '../../world/options';
import { exportOptionOf } from '../../world/options/export-option-of';

const rotpExportOptions = (): ReturnType<typeof exportOptionOf>[] =>
  optionCatalog.map(exportOptionOf);

export { rotpExportOptions };
