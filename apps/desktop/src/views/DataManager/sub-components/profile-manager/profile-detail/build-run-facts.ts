/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import { raceSeed } from '@rotp/run-record';
import { shownSeed } from '@app/game/race/shown-seed';
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import { runTypeLabels } from './build-run-facts.constants';

const connectionFacts = (randomizer: ProfileRandomizerConfig, t: I18n['t'], streaming: boolean): FactsPanelFact[] => {
  const none = t('data-manager:profile-detail.run.none');
  const shown = <T>(secret: T): T | string => (streaming && secret ? t('views-game-layer:streamer.hidden') : secret);
  return [
  ...(randomizer.serverUrl ? [{ label: t('data-manager:profile-detail.run.server'), value: shown(randomizer.serverUrl), mono: true }] : []),
  { label: t('data-manager:profile-detail.run.name'), value: shown(randomizer.slotName) ?? none },
  ...(randomizer.mode === 'online' ? [{ label: t('data-manager:profile-detail.run.password'), value: randomizer.password ? t('data-manager:profile-detail.run.set') : none }] : []),
  { label: t('data-manager:profile-detail.run.death-link'), value: randomizer.deathLink ? t('data-manager:profile-detail.run.on') : t('data-manager:profile-detail.run.off') },
  ];
};

const buildRunFacts = (randomizer: ProfileRandomizerConfig, t: I18n['t'], streaming: boolean): FactsPanelFact[] => [
  {
    label: t('data-manager:profile-detail.run.seed'),
    value: streaming ? t('views-game-layer:streamer.hidden') : shownSeed(randomizer.seed, t),
    mono: true,
    copyable: !streaming && !raceSeed.is(randomizer.seed),
  },
  { label: t('data-manager:profile-detail.run.type'), value: runTypeLabels(t)[randomizer.mode] },
  ...(randomizer.mode === 'local' ? [] : connectionFacts(randomizer, t, streaming)),
];

export { buildRunFacts };
