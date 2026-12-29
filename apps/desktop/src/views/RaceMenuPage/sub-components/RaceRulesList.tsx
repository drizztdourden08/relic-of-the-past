/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { FactsPanel } from '@drizztdourden08/tessera/composites';
import type { RaceSetup } from '@rotp/run-record';
import { raceLines, startOfSetup, widgetNames } from '@app/race-draft';

const RaceRulesList = ({ race }: { race: RaceSetup }) => {
  const t = useT();
  return (
    <FactsPanel
      layout="rows"
      groups={[[
        ...raceLines(startOfSetup(race), t).map(({ label, value }) => ({ label, value })),
        { label: t('race:widgets.short'), value: widgetNames(race.widgets, t).join(', ') || t('race:line.none') },
        { label: t('race:pause.label'), value: race.allow.pause ? t('race:pause.stops') : t('race:pause.runs') },
      ]]}
    />
  );
};

export { RaceRulesList };
