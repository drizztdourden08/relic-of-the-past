/* @layer shared-game @kind logic */
import type { PartialOptionValues } from '../options.type';

const isUniversalKeys = (values: PartialOptionValues): boolean => values['small_key_shuffle'] === 'universal';

export { isUniversalKeys };
