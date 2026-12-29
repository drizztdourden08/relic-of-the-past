/* @layer renderer-appshell @kind hook */
import { useCallback } from 'react';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { resetGame, setAutoSaveConfig } from '@app/game';
import { serializeToIni } from '@rotp/game-core';
import { experimentalFeaturesEnabled } from '@rotp/features';
import { raceSettingsForStart, raceTamper, withRacePacks } from '@app/game/race';
import * as profileStore from '@app/storage/profile-store';
import { loadMsuPack } from '@app/game/msu-pack-loader';
import { loadSpritePacks } from '@app/game/sprite-packs';
import { gateRandomizerBoot } from '@drizztdourden08/brock-randomizer/renderer';
import { resetSession, setOnlineAllowed } from '@app/game/randomizer-client';
import { DEFAULT_SLOT_NAME } from '@rotp/randomizer';
import { onlineSlotName } from '@app/randomizer/rotp-randomizer/online-slot-name-slot';
import type { LoadProfileForGameDeps } from './useProfileManagement.type';
import { ensureProfileAssets } from './ensure-profile-assets';
import { loadInputProfile } from './load-input-profile';
import { loadPlayerSprite } from './load-player-sprite';
import { loadProfileText } from './load-profile-text';
import { loadJapaneseGraphics } from './load-japanese-graphics';

const useLoadProfileForGame = ({ onGameClear, onProfileLoaded, setActiveProfile, setLoadingProfile }: LoadProfileForGameDeps) =>
  useCallback(async (staleProfile: Profile) => {
    onGameClear();
    await resetGame();

    const stored = (await profileStore.listProfiles()).find((p) => p.id === staleProfile.id) ?? staleProfile;
    const { profile, changed } = withRacePacks(stored);
    if (changed) raceTamper.note(profile.id);

    setActiveProfile(staleProfile);
    setLoadingProfile(profile.name);
    log.app(`Loading profile: ${profile.name} (${profile.romFile})`);

    const savedSettings = await profileStore.readConfig(profile.id);
    const settings = await raceSettingsForStart(profile, savedSettings);

    await loadInputProfile(profile.id, settings);
    await loadMsuPack(profile, settings);
    await loadPlayerSprite(settings);
    await loadJapaneseGraphics();
    await loadSpritePacks(profile, settings);

    log.app(`Loaded profile settings (aspect: ${settings.aspectRatio}, viewport: ${settings.viewportConstraint}, renderer: ${settings.newRenderer ? 'new' : 'old'}, language: ${profile.language ?? 'us'})`);

    setAutoSaveConfig({
      enabled: settings.autoSaveEnabled,
      intervalSeconds: settings.autoSaveIntervalSeconds,
      maxEntries: settings.autoSaveMaxEntries,
      saveOnQuit: settings.saveOnQuit,
    });

    const cached = await ensureProfileAssets(profile.romFile);
    if (!cached) {
      setLoadingProfile(null);
      return;
    }
    const { buffer, language } = await loadProfileText(profile, cached, settings);
    const ini = serializeToIni(settings, undefined, language);

    resetSession();

    if (profile.randomizer) {
      const experimental = experimentalFeaturesEnabled(settings);
      setOnlineAllowed(experimental);
      onlineSlotName.current = profile.randomizer.slotName ?? DEFAULT_SLOT_NAME;
      const gate = await gateRandomizerBoot(profile.id, profile.randomizer);
      if (!gate.ok) {
        log.error(textOf(gate.detail));
        setLoadingProfile(null);
        return;
      }
    }

    onProfileLoaded({
      assetData: new Uint8Array(buffer),
      configIni: ini,
      settings,
    });
    await profileStore.setLastProfile(profile.id);
    await profileStore.updateLastPlayed(profile.id);
    setLoadingProfile(null);
  }, [onGameClear, onProfileLoaded, setActiveProfile, setLoadingProfile]);

export { useLoadProfileForGame };
