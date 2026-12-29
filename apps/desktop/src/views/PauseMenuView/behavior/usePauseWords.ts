/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import type { PauseWords } from '../PauseMenuView.type';
import { abilityWords } from './ability-words';
import { headingWords } from './heading-words';
import { screenWords } from './screen-words';
import { useLocalizedNames } from './useLocalizedNames';

const usePauseWords = (): PauseWords => {
  const t = useT();
  const followsSet = useHudSettingsStore((s) => s.pauseWords);
  const { label, ability } = useLocalizedNames();

  return useMemo(() => ({
    headings: followsSet ? headingWords(label, t) : {},
    swordHeading: t('views-game-layer:pause.header.four-sword'),
    abilities: followsSet ? abilityWords(ability, t) : undefined,
    screen: screenWords(t),
  }), [ability, followsSet, label, t]);
};

export { usePauseWords };
