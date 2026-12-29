/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useDateFormatOptions } from '@app/hooks/useDateFormatOptions';
import { useRevealProfileFolder } from '@app/hooks/useRevealProfileFolder';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { SceneBackdrop } from '@app/title';
import { useT, useText } from '@drizztdourden08/brock-react';
import { MODE_BADGE_MESSAGES } from '@app/compounds/ModeBadge';
import { factGroupOf } from '@app/compounds/ProfileHero/behavior/fact-group-of';
import { heroArtSrc } from '@app/compounds/ProfileHero/behavior/hero-art-src';
import { HeroLastSaveTile } from '@app/compounds/ProfileHero/sub-components/HeroLastSaveTile';
import { HeroProgress } from '@app/compounds/ProfileHero/sub-components/HeroProgress';
import { HeroTools } from '@app/compounds/ProfileHero/sub-components/HeroTools';
import { HubGameControls } from '../HubGameControls';
import { HomeTabColumns } from './HomeTabColumns';
import { HomeTabDialogs } from './HomeTabDialogs';
import { buildRaceFacts } from './build-race-facts';
import { buildRandomizerFacts } from './build-randomizer-facts';
import { buildProfileFacts } from './build-summary-facts';
import { deriveProfileMode } from './derive-profile-mode';
import { useHomeRandomizerStatus } from './useHomeRandomizerStatus';
import { useHomeSaveFileChecks } from './useHomeSaveFileChecks';
import { useHomeTabSaves } from './useHomeTabSaves';
import type { HomeHeroContentProps } from './home-tab.type';

const backdrop = <SceneBackdrop />;

const HomeHeroContent = (props: HomeHeroContentProps) => {
  const { slots, profile, isGameRunning, onStartGame, onStopGame, onResetGame, vanillaSafe } = props;
  const { Eyebrow, Title, Backdrop, Art, Actions, Tools, Facts, Aside, Panel } = slots;
  const t = useT();
  const text = useText();
  const dates = useDateFormatOptions();
  const streaming = useStreamerMode();
  const { id: profileId, romFile, lastPlayed, created, randomizer, race } = profile;
  const saves = useHomeTabSaves({ profileId, isGameRunning, onStartGame });
  const { heroSave, normalScreenshots, busyNormal, handleLoadNormal, handleImportSram } = saves;
  const { reveal, canReveal } = useRevealProfileFolder(profileId);
  const randomizerStatus = useHomeRandomizerStatus();
  const mode = deriveProfileMode(randomizer, vanillaSafe);
  const progress = useHomeSaveFileChecks(profileId, mode, isGameRunning);
  const art = heroArtSrc(mode);

  const facts = useMemo(() => {
    const run = buildRandomizerFacts(t, randomizer, randomizerStatus, streaming);
    const own = factGroupOf(buildProfileFacts({ romFile, lastPlayed, created }, t, dates));
    return [own, ...(run ? [factGroupOf(run)] : []), ...(race ? [factGroupOf(buildRaceFacts(race, t))] : [])];
  }, [romFile, lastPlayed, created, randomizer, race, randomizerStatus, streaming, t, dates]);

  const handleImportSramClick = useCallback(() => void handleImportSram(), [handleImportSram]);

  const lastSave = useMemo(() => (heroSave ? {
    name: heroSave.name,
    timestamp: heroSave.timestamp,
    screenshotUrl: normalScreenshots[heroSave.id] ?? null,
    busy: busyNormal === heroSave.id,
    onLoad: () => void handleLoadNormal(heroSave.id),
  } : null), [heroSave, normalScreenshots, busyNormal, handleLoadNormal]);

  return (
    <>
      <Eyebrow>{t('profiles:home.mode')}</Eyebrow>
      <Title>{race === undefined ? text(MODE_BADGE_MESSAGES[mode]) : t('race:title')}</Title>
      <Backdrop kind="node" node={backdrop} />
      {art !== null && <Art kind="image" src={art} alt="" pixelated />}
      <Actions>
        <HubGameControls isGameRunning={isGameRunning} showPlay size="md" onStartGame={onStartGame} onStopGame={onStopGame} onResetGame={onResetGame} />
      </Actions>
      <Tools>
        <HeroTools canRevealFolder={canReveal} onOpenFolder={reveal} onImportSram={handleImportSramClick} />
      </Tools>
      <Facts rows={facts} />
      {lastSave && <Aside><HeroLastSaveTile save={lastSave} /></Aside>}
      {progress && <Panel><HeroProgress files={progress} /></Panel>}
      <Box className="home-tab">
        <HomeTabColumns profileId={profileId} saves={saves} isGameRunning={isGameRunning} />
        <HomeTabDialogs saves={saves} />
      </Box>
    </>
  );
};

export { HomeHeroContent };
