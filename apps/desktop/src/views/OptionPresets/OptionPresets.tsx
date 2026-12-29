/* @layer renderer-views @kind view */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { Button, ButtonRow, Grid, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ItemCard, OptionGroup } from '@drizztdourden08/tessera/composites';
import { BUILT_IN_PRESETS } from '@rotp/randomizer';
import { FORM_SCOPE } from '@app/option-presets';
import type { PresetValues } from '@app/option-presets';
import { CARD_MIN_WIDTH } from './OptionPresets.constants';
import { ownPresetActions } from './behavior/own-preset-actions';
import { usePresetShelf } from './behavior/usePresetShelf';
import { PresetDialogs } from './sub-components/PresetDialogs';
import type { OptionPresetsProps } from './OptionPresets.type';

const OptionPresets = ({ values, onApply }: OptionPresetsProps) => {
  const t = useT();
  const text = useText();
  const shelf = usePresetShelf({ scope: FORM_SCOPE, values, onApply });
  const { own, loaded, apply, ask, isInUse } = shelf;
  const inUse = useMemo(() => ({ label: t('views-randomizer:presets.in-use'), tone: 'success' as const }), [t]);
  const factsOf = (held: PresetValues) => {
    const used = isInUse(held);
    return { selected: used, status: used ? inUse : undefined };
  };

  return (
    <>
      <OptionGroup title={t('views-randomizer:presets.built-in')} tone="live">
        <Grid minColWidth={CARD_MIN_WIDTH} gap="sm">
          {BUILT_IN_PRESETS.map((preset) => (
            <ItemCard
              key={preset.id}
              title={text(preset.label)}
              details={text(preset.help)}
              {...factsOf(preset.values)}
              actions={apply === undefined ? undefined : [{ id: 'use', label: t('views-randomizer:presets.use'), kind: 'primary', onSelect: () => apply(preset.values) }]}
            />
          ))}
        </Grid>
      </OptionGroup>
      <OptionGroup title={t('views-randomizer:presets.own')} tone="live">
        <Stack gap="sm">
          <Text variant="caption">{own.length === 0 ? t('views-randomizer:presets.own.empty') : t('views-randomizer:presets.kept')}</Text>
          <ButtonRow align="start">
            <Button size="sm" variant="primary" disabled={!loaded} onClick={() => ask({ kind: 'save' })}>{t('views-randomizer:presets.save')}</Button>
            <Button size="sm" variant="secondary" disabled={!loaded} onClick={() => ask({ kind: 'add' })}>{t('views-randomizer:presets.add')}</Button>
          </ButtonRow>
          <Grid minColWidth={CARD_MIN_WIDTH} gap="sm">
            {own.map((preset) => (
              <ItemCard
                key={preset.id}
                title={preset.name}
                details={t('views-randomizer:presets.changed', { count: Object.keys(preset.values).length })}
                {...factsOf(preset.values)}
                actions={ownPresetActions(preset, shelf, t)}
              />
            ))}
          </Grid>
        </Stack>
      </OptionGroup>
      <PresetDialogs shelf={shelf} scope={FORM_SCOPE} />
    </>
  );
};

export { OptionPresets };
