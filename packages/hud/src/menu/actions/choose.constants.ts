/* @layer shared-hud @kind constants */
import type { HudListName } from '../../types/hud-interact';

const WORN_LISTS: ReadonlySet<HudListName> = new Set<HudListName>([
  'swords', 'shields', 'mails', 'gloves', 'bows', 'boomerangs',
]);

export { WORN_LISTS };
