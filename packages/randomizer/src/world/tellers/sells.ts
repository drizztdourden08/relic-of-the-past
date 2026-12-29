/* @layer shared-game @kind logic */
import type { FieldValues } from '../setting-pattern';
import type { TellerHelp } from './teller.type';

const sells = (help: TellerHelp) => ({ sells: sold }: FieldValues): boolean => Array.isArray(sold) && sold.includes(help);

export { sells };
