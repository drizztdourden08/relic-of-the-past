/* @layer bridge-wasm @kind logic */
import type { MinigameArms } from '@rotp/game-core';
import type { Placement } from '../../world/fill/placement.type';
import { MINIGAME_IDS } from '../../world/minigames/minigame-games.constants';
import { minigameTablesOfSeed } from '../../world/minigames/tables';
import type { PhysicalPlan } from '../physical-plan.type';
import { minigameItemArmsOf } from './minigame-item-arms-of';
import type { MinigameItemContext } from './minigame-item-arms-of';
import { minigamePriceArmsOf } from './minigame-price-arms-of';
import type { MinigamePriceContext } from './minigame-price-arms-of';

/** Everything to arm for the minigames of a seed, or undefined when it leaves them alone. */
const minigameSessionOf = (
  { seed, minigames }: Placement, plan: PhysicalPlan, context: MinigameItemContext & MinigamePriceContext,
): MinigameArms | undefined => {
  if (minigames === undefined) return undefined;
  const tables = minigameTablesOfSeed(seed, minigames);
  return {
    lists: tables.results.map(({ game, list, chests, seconds }) => ({ game: MINIGAME_IDS.indexOf(game), ...list, chests, seconds })),
    items: minigameItemArmsOf(minigames, plan, context),
    prices: minigamePriceArmsOf(tables, context),
    ...(tables.archery === undefined ? {} : { archery: tables.archery }),
  };
};

export { minigameSessionOf };
