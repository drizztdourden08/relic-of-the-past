/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { Field, Flex, Icon, SegmentedControl, Stack, ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { CHEATS_WIDGET, RACE_WIDGETS } from '@rotp/features';
import { raceLines, widgetNames } from '@app/race-draft';
import type { RaceDraft, RaceLineId, RaceStart } from '@app/race-draft';
import { useRaceStart } from './behavior/useRaceStart';
import { withWidget } from './behavior/with-widget';
import type { RaceRulesStepProps } from './RaceRulesStep.type';
import { RaceRuleDialog } from './sub-components/RaceRuleDialog';

const RaceRulesStep = (props: RaceRulesStepProps) => {
  const t = useT();
  const { values, update } = props;
  const { race, language, msuPack, palace } = values;
  const { startFrom, hasProfile, hasLast } = useRaceStart(props);
  const [open, setOpen] = useState<RaceLineId | null>(null);
  const change = (patch: Partial<RaceDraft>): void => update({ race: { ...race, ...patch } });
  const offered = RACE_WIDGETS.filter((id) => id !== CHEATS_WIDGET || race.allow.cheats);

  return (
    <Stack gap="md">
      <Field label={t('race:start-from.label')}>
        <SegmentedControl<RaceStart>
          aria-label={t('race:start-from.label')}
          value={race.start}
          onChange={startFrom}
          options={[
            { value: 'classic', label: t('race:start-from.classic') },
            { value: 'profile', label: t('race:start-from.profile'), disabled: !hasProfile },
            { value: 'last', label: t('race:start-from.last'), disabled: !hasLast },
          ]}
        />
      </Field>
      <ListItemList label={t('race:wizard.step.rules')}>
        {raceLines({ rules: race, play: { language, msuPack, palace } }, t).map(({ id, label, value }) => (
          <ListItemRow key={id} name={label} columns={[{ primary: value, align: 'end' }]} action={<Icon name="chevron-right" />} actionVisibility="always" onClick={() => setOpen(id)} />
        ))}
      </ListItemList>
      <Field label={t('race:widgets.label')} hint={t('race:widgets.description')}>
        <Flex gap="2xs" wrap>
          {offered.map((id) => (
            <ToggleGroup
              key={id}
              value={race.widgets.filter((each) => each === id)}
              options={[{ value: id, label: widgetNames([id], t)[0] ?? id }]}
              onChange={(own) => change({ widgets: withWidget({ offered, held: race.widgets, id, isOn: own.length > 0 }) })}
            />
          ))}
        </Flex>
      </Field>
      <RaceRuleDialog {...props} change={change} line={open} onClose={() => setOpen(null)} />
    </Stack>
  );
};

export { RaceRulesStep };
