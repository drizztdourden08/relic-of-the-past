/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import { wizardFactsOf } from '@app/randomizer/wizard/wizard-facts-of';
import { play } from './play';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const racePlayRows = (values: ProfileWizardValues, t: I18n['t']): FactsPanelFact[] => {
  const { race, name, online } = values;
  const role = play.roleOf(values);
  return [
    ...(role === null ? [] : [{ label: t('race-lobby:role.label'), value: t(`race-lobby:summary.${role}`, { server: online.server.trim() }) }]),
    { label: t('race:name.label'), value: race.name.trim() || name.trim() },
    { label: t('race:items.label'), value: wizardFactsOf(values).enabled ? t('race:items.randomizer-hidden') : t('race:items.original') },
  ];
};

export { racePlayRows };
