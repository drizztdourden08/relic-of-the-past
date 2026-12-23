/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { useMemo } from 'react';
import { isRemoval } from '@app/compounds/InventoryEditor';
import { ChoicePopover } from '../../ChoicePopover';
import type { ChoiceOption } from '../../ChoicePopover.type';
import type { OptionParams, TierListProps } from '../ItemsTab.type';

const hexOf = (id: number): string => `0x${id.toString(16).padStart(2, '0')}`;

const optionOf = (params: OptionParams): ChoiceOption => {
  const { t, spec, tier, current, spritesBase, write } = params;
  const { slot } = spec;
  const base = {
    key: String(tier.value),
    sprite: tier.sprite ? `${spritesBase}${tier.sprite}.png` : null,
    current: tier.value === current,
  };
  if (isRemoval(tier)) {
    return { ...base, label: t('views-cheats:tier.remove'), tone: 'remove', onPick: () => write({ op: 'set', slot, value: 0 }) };
  }
  if (tier.value > current && tier.receiveItemId !== undefined) {
    const { receiveItemId, value, label } = tier;
    return {
      ...base, label: t('views-cheats:tier.give', { name: label }), tone: 'give', hint: hexOf(receiveItemId),
      onPick: () => write({ op: 'give', slot, value, receiveItemId, label }),
    };
  }
  return { ...base, label: t('views-cheats:tier.set', { name: tier.label }), tone: 'set', onPick: () => write({ op: 'set', slot, value: tier.value }) };
};

const noop = (): void => undefined;

const TierList = ({ open, current, spritesBase, write, onClose }: TierListProps) => {
  const { spec, anchor } = open;
  const t = useT();

  const { title, options } = useMemo(() => {
    if (spec.kind === 'bottle') {
      return { title: t('views-cheats:tier.bottle'), options: [{ key: 'notice', label: t('views-cheats:tier.bottleNotice'), tone: 'plain' as const, onPick: noop }] };
    }
    const held = spec.tiers.find((tier) => tier.value === current) ?? spec.tiers.find((tier) => tier.value > 0);
    return {
      title: held?.label ?? spec.nameKey,
      options: spec.tiers.map((tier) => optionOf({ t, spec, tier, current, spritesBase, write })),
    };
  }, [t, spec, current, spritesBase, write]);

  return <ChoicePopover title={title} options={options} anchor={anchor} onClose={onClose} />;
};

export { TierList };
