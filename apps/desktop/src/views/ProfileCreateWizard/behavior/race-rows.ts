/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import { raceLines, widgetNames } from '@app/race-draft';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const raceRows = ({ race, language, msuPack, palace }: ProfileWizardValues, t: I18n['t']): FactsPanelFact[] => [
  ...raceLines({ rules: race, play: { language, msuPack, palace } }, t).map(({ label, value }) => ({ label, value })),
  { label: t('race:widgets.short'), value: widgetNames(race.widgets, t).join(', ') || t('race:line.none') },
];

export { raceRows };
