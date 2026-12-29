/* @layer renderer-lib @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { RACE_GROUPS } from '@rotp/run-record';
import type { RaceAllow } from '@rotp/run-record';
import type { RaceStartValue } from './race-draft.type';
import type { RaceLine } from './race-line.type';
import { LINE_VALUES } from './race-line-values.constants';

const allowedText = ({ states, turbo, cheats, path }: RaceAllow, t: I18n['t']): string => {
  const allowed = [
    ...(states ? [t('race:allow.states')] : []),
    ...(turbo ? [t('race:allow.turbo')] : []),
    ...(cheats ? [t('race:allow.cheats')] : []),
    ...(path === true ? [t('race:allow.path')] : []),
  ];
  return allowed.length === 0 ? t('race:line.off') : allowed.join(', ');
};

const raceLines = (value: RaceStartValue, t: I18n['t']): RaceLine[] => {
  const { ownGroups, allow } = value.rules;
  return [
    { id: 'rules', label: t('race:line.label.rules'), value: allowedText(allow, t) },
    ...RACE_GROUPS.map((group) => ({
      id: group,
      label: t(`race:line.label.${group}`),
      value: ownGroups.includes(group) ? t('race:line.own') : LINE_VALUES[group](value, t),
    })),
  ];
};

export { raceLines };
