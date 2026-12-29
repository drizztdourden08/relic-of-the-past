/* @layer renderer-components @kind logic */
import type { I18n, MessageKey, Text } from '@drizztdourden08/brock-core/i18n';
import { TRICKS } from '@rotp/features';
import type { GameSettings, Trick } from '@rotp/features';
import { trickStanding } from '@rotp/game-core';
import { TRICK_GROUPS } from '../tricks-settings.constants';
import type { TrickLine, TrickSection } from '../tricks-settings.type';
import { settingLabel } from './setting-label';

interface TrickSectionsArgs {
  settings: GameSettings;
  t: I18n['t'];
  text: (text: Text) => string;
}

const howOf = (trick: Trick, t: I18n['t']): string => {
  const how = t(`tricks:${trick.id}.how` as MessageKey);
  if (trick.needs.length === 0) return how;
  const items = trick.needs.map((need) => t(`tricks:need.${need}` as MessageKey)).join(', ');
  return `${how} ${t('tricks:needs', { items })}`;
};

const trickSections = ({ settings, t, text }: TrickSectionsArgs): readonly TrickSection[] => {
  const standingOf = trickStanding(settings);
  const lineOf = (trick: Trick): TrickLine => {
    const { state, decidedBy } = standingOf(trick);
    const setting = decidedBy === null ? '' : text(settingLabel(decidedBy));
    return {
      id: trick.id,
      name: t(`tricks:${trick.id}.name` as MessageKey),
      how: howOf(trick, t),
      state,
      mark: t(`tricks:state.${state}`, { setting }),
      opens: decidedBy,
    };
  };
  return TRICK_GROUPS.map((group) => ({
    group,
    title: t(`tricks:group.${group}`),
    lines: TRICKS.filter((trick) => trick.group === group).map(lineOf),
  }));
};

export { trickSections };
