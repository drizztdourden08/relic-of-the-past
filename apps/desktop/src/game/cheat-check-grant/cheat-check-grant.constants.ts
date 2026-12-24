/* @layer bridge-wasm @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { OriginalRefusal } from '@rotp/randomizer';

const ORIGINAL_REFUSAL_MESSAGES = {
  event: 'views-cheats:grant.blocked.event',
  prize: 'views-cheats:grant.blocked.prize',
  boss: 'views-cheats:grant.blocked.boss',
  'shop-or-pond': 'views-cheats:grant.blocked.shopOrPond',
  counter: 'views-cheats:grant.blocked.counter',
  'story-item': 'views-cheats:grant.blocked.storyItem',
  'dungeon-item': 'views-cheats:grant.blocked.dungeonItem',
  'no-item': 'views-cheats:grant.blocked.noItem',
  'no-fact': 'views-cheats:grant.blocked.noFact',
} as const satisfies Record<OriginalRefusal, MessageKey>;

export { ORIGINAL_REFUSAL_MESSAGES };
