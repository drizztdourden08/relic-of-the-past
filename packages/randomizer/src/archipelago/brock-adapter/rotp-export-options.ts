/* @layer shared-game @kind logic */
import { optionCatalog } from '../../world/options';
import { exportOptionOf } from '../../world/options/export-option-of';
import { LOCAL_ONLY_OPTION_KEYS } from '../../world/options/local-only-option-keys.constants';

const rotpExportOptions = (): ReturnType<typeof exportOptionOf>[] =>
  optionCatalog.filter(({ key }) => !LOCAL_ONLY_OPTION_KEYS.has(key)).map(exportOptionOf);

export { rotpExportOptions };
