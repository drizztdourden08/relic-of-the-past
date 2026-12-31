/* @layer shared-features @kind constants */
import { GBA_ENTRIES } from './gba-entries.constants';
import type { GbaSettings, GbaStore, GbaValues } from './gba.type';
import { gbaOffValue } from './values/gba-off-value';

const offValuesOf = (store: GbaStore): GbaValues =>
  Object.fromEntries(GBA_ENTRIES.flatMap(({ id, home, control }) => ('in' in home && home.in === store ? [[id, gbaOffValue(control)]] : [])));

const GBA_DEFAULTS: GbaSettings = { gbaRules: offValuesOf('gbaRules'), gbaLook: offValuesOf('gbaLook'), gbaSounds: offValuesOf('gbaSounds') };

export { GBA_DEFAULTS };
