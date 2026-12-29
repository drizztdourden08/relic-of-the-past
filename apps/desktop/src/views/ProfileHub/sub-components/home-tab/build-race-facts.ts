/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { raceCode } from '@rotp/run-record';
import type { RaceSetup } from '@rotp/run-record';
import type { SummaryFact } from './home-tab.type';

const buildRaceFacts = (race: RaceSetup, t: I18n['t']): SummaryFact[] => [
  { label: t('race:name.label'), value: race.name },
  { label: t('race:code.short'), value: raceCode(race), mono: true },
];

export { buildRaceFacts };
