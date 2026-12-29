/* @layer shared-game @kind logic */
import type { TellerSetting } from './teller.type';

const sellsOnlyReadings = ({ sells }: Pick<TellerSetting, 'sells'>): boolean => sells.every((help) => help === 'reading');

export { sellsOnlyReadings };
