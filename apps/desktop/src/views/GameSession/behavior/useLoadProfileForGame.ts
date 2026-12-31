/* @layer renderer-appshell @kind hook */
import { useCallback } from 'react';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { resetGame, setAutoSaveConfig } from '@app/game';
import { serializeToIni, mergeSettings } from '@rotp/game-core';
import { experimentalFeaturesEnabled } from '@rotp/features';
import * as profileStore from '@app/storage/profile-store';
import { loadMsuPack } from '@app/game/msu-pack-loader';
import { gateRandomizerBoot } from '@drizztdourden08/brock-randomizer/renderer';
import { clearPendingBoot, resetSession, setOnlineAllowed } from '@app/game/randomizer-client';
import { DEFAULT_SLOT_NAME } from '@rotp/randomizer';
import { onlineSlotName } from '@app/randomizer/rotp-randomizer/online-slot-name-slot';
import type { LoadProfileForGameDeps } from './useProfileManagement.type';
import { ensureProfileAssets } from './ensure-profile-assets';
import { loadInputProfile } from './load-input-profile';
import { loadPlayerSprite } from './load-player-sprite';
import { loadLanguageScreens } from './load-language-screens';
import { profileNames } from './profile-names';
import { loadJapaneseGraphics } from './load-japanese-graphics';
import { roomRefusesStart } from './room-refuses-start';

const useLoadProfileForGame = ({ onGameClear, onProfileLoaded, setActiveProfile, setLoadingProfile }: LoadProfileForGameDeps) =>
  useCallback(async (staleProfile: Profile) => {
    onGameClear();
    await resetGame();

    const profile = (await profileStore.listProfiles()).find((p) => p.id === staleProfile.id) ?? staleProfile;

    setActiveProfile(staleProfile);
    setLoadingProfile(profile.name);
    log.app(`Loading profile: ${profile.name} (${profile.romFile})`);

    const savedSettings = await profileStore.readConfig(profile.id);
    const settings = mergeSettings((savedSettings ?? {}));

    await loadInputProfile(profile.id, settings);
    await loadMsuPack(profile, settings);
    await loadPlayerSprite(settings);
    await loadJapaneseGraphics();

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
    const { buffer, language, namePacks } = await profileNames(profile, cached);
    const ini = serializeToIni(settings, undefined, language);
    await loadLanguageScreens(profile.language, namePacks);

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
      if (await roomRefusesStart(profile.randomizer)) {
        clearPendingBoot();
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
