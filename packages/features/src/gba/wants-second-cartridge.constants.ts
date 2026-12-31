/* @layer shared-features @kind constants */
import { GBA_ENTRIES } from './gba-entries.constants';

const RULES_ON_THE_CARTRIDGE = GBA_ENTRIES.filter(({ needs, home }) => needs !== 'nothing' && 'in' in home && home.in === 'gbaRules');

export { RULES_ON_THE_CARTRIDGE };
