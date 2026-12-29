/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Stack, TagPicker, Toggle, ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { ROUND_ITEMS } from '@rotp/navigation';
import type { PlaceKind } from '@rotp/play-modes';
import { ITEM_LABEL_KEYS, withPlaceKinds } from '@app/hide-draft';
import { PLACE_ORDER } from '../HideAndSeek.constants';
import type { RulesFormProps } from '../HideAndSeek.type';
import { RegionRules } from './RegionRules';

const WorldRules = ({ rules, onChange }: RulesFormProps) => {
  const t = useT();
  const { places, items, flyInBothWorlds, seekersSeeEachOther } = rules;
  const setKinds = (kinds: PlaceKind[]): void => { if (kinds.length > 0) onChange(withPlaceKinds(rules, kinds)); };
  return (
    <Stack gap="md">
      <ToggleGroup<PlaceKind>
        label={t('hide-and-seek:rule.places')}
        value={[...places.kinds]}
        options={PLACE_ORDER.map((kind) => ({ value: kind, label: t(`hide-and-seek:rule.places.${kind}`) }))}
        onChange={setKinds}
      />
      <RegionRules rules={rules} onChange={onChange} />
      <Toggle checked={flyInBothWorlds} onChange={(on) => onChange({ ...rules, flyInBothWorlds: on })} label={t('hide-and-seek:rule.fly')} />
      <Toggle checked={seekersSeeEachOther} onChange={(on) => onChange({ ...rules, seekersSeeEachOther: on })} label={t('hide-and-seek:rule.see')} />
      <Toggle checked={items === 'all'} onChange={(on) => onChange({ ...rules, items: on ? 'all' : [...ROUND_ITEMS] })} label={t('hide-and-seek:rule.all-items')} />
      {items !== 'all' && (
        <TagPicker<string>
          label={t('hide-and-seek:rule.items')}
          value={[...items]}
          groups={[{ id: 'items', options: ROUND_ITEMS.map((item) => ({ value: item, label: t(`game-labels:inv.name.${ITEM_LABEL_KEYS[item]}`) })) }]}
          onChange={(next) => onChange({ ...rules, items: next })}
        />
      )}
    </Stack>
  );
};

export { WorldRules };
