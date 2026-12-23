/* @layer renderer-components @kind logic */
import { getItemSprite } from '@rotp/game-data';
import { PROGRESSIVE_FAMILIES, progressiveFamilyName, progressiveTierName, progressiveTierKeyOf } from '@rotp/randomizer';
import type { ProgressiveModeSetting, ProgressiveSetting } from '@rotp/randomizer';
import type { ItemId } from '@rotp/game-data';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { itemName } from '@app/game/record-text';
import type { ProgressiveLadder } from './progressive-ladders.type';

const labelOf = (item: ItemId | undefined, name: string): string => (item === undefined ? name : itemName({ id: item, name }));

const spriteOf = (item: ItemId | undefined, spritesAvailable: boolean): string | undefined =>
  (spritesAvailable && item !== undefined ? getItemSprite(item) : undefined);

const progressiveLaddersOf = (
  setting: ProgressiveSetting, modes: Partial<ProgressiveModeSetting>, spritesAvailable: boolean, t: I18n['t'],
): ProgressiveLadder[] =>
  PROGRESSIVE_FAMILIES.map((family) => {
    const rungs = family.tierLabels.map((_neutral, index) => {
      const sprite = spriteOf(family.tiers[index], spritesAvailable);
      return {
        key: progressiveTierKeyOf(family.id, index),
        label: labelOf(family.tiers[index], progressiveTierName(family, index)),
        index,
        checked: setting[family.id][index] !== false,
        ...(sprite === undefined ? {} : { sprite }),
      };
    });
    const ticked = rungs.filter((rung) => rung.checked).length;
    return {
      id: family.id,
      name: labelOf(family.poolItem, progressiveFamilyName(family)),
      countText: t('compounds:progressive-tiers-block.count', { ticked, total: rungs.length }),
      rungs,
      noneOn: ticked === 0,
      mode: modes[family.id] ?? 'progressive',
    };
  });

export { progressiveLaddersOf };
