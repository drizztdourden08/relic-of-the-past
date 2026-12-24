/* @layer shared-game @kind logic */
import type { MenuOnlyValue, PackNameValue } from '../../variables/types';

const isMenuOnly = (value: PackNameValue): value is MenuOnlyValue => value.base === undefined;

export { isMenuOnly };
