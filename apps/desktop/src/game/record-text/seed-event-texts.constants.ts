/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const SEED_EVENT_TEXTS: Readonly<Partial<Record<string, Text>>> = {
  'check-312': msg('randomizer-rotp:event.pedestal-item'),
  'check-317': msg('randomizer-rotp:event.hobo-gift'),
  'check-318': msg('randomizer-rotp:event.merchant-sale'),
  'check-319': msg('randomizer-rotp:event.witch-ready'),
  'check-320': msg('randomizer-rotp:event.witch-collected'),
  'check-322': msg('randomizer-rotp:event.smiths-paid'),
  'check-323': msg('randomizer-rotp:event.smiths-done'),
};

const BOSS_ITEM_EVENTS: ReadonlySet<string> = new Set([
  'check-364', 'check-374', 'check-384', 'check-394', 'check-404', 'check-414',
  'check-424', 'check-434', 'check-444', 'check-454', 'check-464', 'check-474',
]);

export { BOSS_ITEM_EVENTS, SEED_EVENT_TEXTS };
