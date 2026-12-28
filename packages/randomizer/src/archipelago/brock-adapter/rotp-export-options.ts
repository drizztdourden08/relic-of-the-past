/* @layer shared-game @kind logic */
import { optionCatalog } from '../../world/options';
import { exportOptionOf } from '../../world/options/export-option-of';
import { onlineOptionOf } from './online-option-of';

const rotpExportOptions = (): ReturnType<typeof exportOptionOf>[] =>
  optionCatalog.map((option) => exportOptionOf(onlineOptionOf(option)));

export { rotpExportOptions };
