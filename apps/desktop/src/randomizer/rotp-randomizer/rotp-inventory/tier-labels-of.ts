/* @layer renderer-app @kind logic */
import type { ItemId } from '@rotp/game-data';
import { itemName } from '@app/game/record-text';

const tierLabelsOf = (tiers: readonly ItemId[], label: string): string[] | undefined =>
  (tiers.length > 1 ? tiers.map((id) => itemName({ id, name: label })) : undefined);

export { tierLabelsOf };
