/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { shownSeed } from '@app/game/race/shown-seed';
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import type { HomeRandomizerStatus, SummaryFact } from './home-tab.type';

const buildRandomizerFacts = (
  t: I18n['t'],
  randomizer: ProfileRandomizerConfig | undefined,
  status: HomeRandomizerStatus,
  streaming: boolean,
): SummaryFact[] | null => {
  if (!randomizer) return null;
  const { sessionStatusLabel } = status;
  const seed = streaming ? t('views-game-layer:streamer.hidden') : shownSeed(randomizer.seed, t);
  return [
    { label: t('profiles:home.facts.seed'), value: seed, title: seed, mono: true },
    { label: t('profiles:home.facts.connection'), value: randomizer.mode === 'online' ? t('profiles:home.facts.archipelago') : t('profiles:home.facts.local') },
    { label: t('profiles:home.facts.session'), value: sessionStatusLabel, title: sessionStatusLabel },
  ];
};

export { buildRandomizerFacts };
