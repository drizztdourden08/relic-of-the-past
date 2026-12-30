/* @layer renderer-hud @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { PauseLabelKey } from '@rotp/languages';

const MARKED_GLYPH = 6;

const HEADING_MESSAGES = {
  item: 'views-game-layer:pause.header.item',
  equipment: 'views-game-layer:pause.header.equipment',
  'dungeon-item': 'views-game-layer:pause.header.dungeonItem',
  crystals: 'views-game-layer:pause.header.crystals',
  pendants: 'views-game-layer:pause.header.pendants',
  do: 'views-game-layer:pause.header.do',
} as const satisfies Record<PauseLabelKey, MessageKey>;

export { HEADING_MESSAGES, MARKED_GLYPH };
