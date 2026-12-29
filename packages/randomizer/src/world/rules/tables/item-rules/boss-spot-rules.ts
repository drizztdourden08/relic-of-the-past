/* @layer shared-game @kind logic */
import { familyOfDungeonItem } from '../../../dungeon-items/dungeon-item-modes';
import type { World } from '../../../world.type';
import type { ItemRuleEntry } from '../../rule-entry.type';

const bossSpotRules = ({ options }: World): ItemRuleEntry[] =>
  [...options.bossSpots?.refused ?? []].map(([location, kinds]): ItemRuleEntry => ({
    location,
    allowed: (item) => {
      const kind = familyOfDungeonItem(item);
      return kind === undefined || !kinds.has(kind);
    },
  }));

export { bossSpotRules };
