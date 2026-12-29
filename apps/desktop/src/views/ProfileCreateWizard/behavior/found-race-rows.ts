/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import { raceCode } from '@rotp/run-record';
import type { RaceSetup } from '@rotp/run-record';
import { raceLines, startOfSetup, widgetNames } from '@app/race-draft';

const foundRaceRows = (race: RaceSetup, t: I18n['t']): FactsPanelFact[] => [
  { label: t('race:name.label'), value: race.name },
  { label: t('race:code.short'), value: raceCode(race), mono: true },
  { label: t('race:items.label'), value: race.items === 'original' ? t('race:items.original') : t('race:items.randomizer-hidden') },
  ...raceLines(startOfSetup(race), t).map(({ label, value }) => ({ label, value })),
  { label: t('race:widgets.short'), value: widgetNames(race.widgets, t).join(', ') || t('race:line.none') },
  { label: t('race:pause.label'), value: race.allow.pause ? t('race:pause.stops') : t('race:pause.runs') },
];

export { foundRaceRows };
