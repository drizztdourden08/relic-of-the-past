/* @layer shared-game @kind logic */
import { languageKeyFor } from './language-key-for';
import type { LayerSet, PackValues } from './name-layers.type';

const packKeyFor = (values: PackValues, set: LayerSet): string | null =>
  languageKeyFor(Object.keys(values).filter((key) => Object.keys(values[key] ?? {}).length > 0), set);

export { packKeyFor };
