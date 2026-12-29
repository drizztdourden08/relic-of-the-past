/* @layer shared-game @kind logic */
import { STORY_EVENT } from '../../events';
import { ITEM } from '../../item-ids';
import type { GroveGameId } from '../../minigames/settings/minigame-settings.type';
import { TRUE, any, has, seedIs, when } from '../rule-node-build';
import type { RuleNode } from '../rule-node.type';
import { seedKey } from '../seeded-price';

const groveOpensNode = (game: GroveGameId): RuleNode => {
  const opens = seedKey.minigameOpens(game);
  return when(
    seedIs(opens, 'bird'),
    any(has(STORY_EVENT.weathervaneOpened), has(ITEM.activatedFlute)),
    when(seedIs(opens, 'flute'), any(has(ITEM.flute), has(ITEM.activatedFlute)), TRUE),
  );
};

export { groveOpensNode };
