/* @layer renderer-appshell @kind hook */
import { useCallback } from 'react';
import { useSettingsStore } from '@drizztdourden08/brock-react';
import { log } from '@app/log-bus';
import { resetGame, setAutoSaveConfig } from '@app/game';
import { serializeToIni } from '@rotp/game-core';
import type { AppSettings } from '@app/settings.type';
import { raceTamper, withRacePacks } from '@app/game/race';
import { withModPacks } from '@app/mods/content/with-mod-packs';
import * as profileStore from '@app/storage/profile-store';
import { loadMsuPack } from '@app/game/msu-pack-loader';
import { loadSpritePacks } from '@app/game/sprite-packs';
import { resetSession } from '@app/game/randomizer-client';
import { prepareRooms } from '@app/mods/rooms/prepare-rooms';
import { NO_GAME_FILES, passesStartGate, settingsToPlay, tellNotStarted } from '@app/game/start-check';
import type { LoadProfileForGameDeps } from './useProfileManagement.type';
import { ensureProfileAssets } from './ensure-profile-assets';
import { loadInputProfile } from './load-input-profile';
import { loadPlayerSprite } from './load-player-sprite';
import { loadProfileText } from './load-profile-text';
import { loadJapaneseGraphics } from './load-japanese-graphics';

const useLoadProfileForGame = ({ onGameClear, onProfileLoaded, setActiveProfile, setLoadingProfile }: LoadProfileForGameDeps) => {
  const store = useSettingsStore<AppSettings>();
  return useCallback(async (staleProfile: Profile) => {
    onGameClear();
    await resetGame();

    const stored = (await profileStore.listProfiles()).find((p) => p.id === staleProfile.id) ?? staleProfile;
    const { profile: chosen, changed } = withRacePacks(stored);
    if (changed) raceTamper.note(chosen.id);

    setActiveProfile(staleProfile);
    const settings = await settingsToPlay(chosen, store);
    if (settings === null) return;
    const profile = await withModPacks(chosen, settings);
    setLoadingProfile(profile.name);
    log.app(`Loading profile: ${profile.name} (${profile.romFile})`);

    await loadInputProfile(profile.id, settings);
    await loadMsuPack(profile, settings);
    await loadPlayerSprite(settings);
    await loadJapaneseGraphics();
    await loadSpritePacks(profile, settings);
    await prepareRooms(profile, settings);

    log.app(`Loaded profile settings (aspect: ${settings.aspectRatio}, viewport: ${settings.viewportConstraint}, renderer: ${settings.newRenderer ? 'new' : 'old'}, language: ${profile.language ?? 'us'})`);

    setAutoSaveConfig({
      enabled: settings.autoSaveEnabled,
      intervalSeconds: settings.autoSaveIntervalSeconds,
      maxEntries: settings.autoSaveMaxEntries,
      saveOnQuit: settings.saveOnQuit,
    });

    const cached = await ensureProfileAssets(profile.romFile);
    if (!cached) {
      tellNotStarted(NO_GAME_FILES);
      setLoadingProfile(null);
      return;
    }
    const { buffer, language } = await loadProfileText(profile, cached, settings);
    const ini = serializeToIni(settings, undefined, language);

    resetSession();

    if (!(await passesStartGate(profile, settings))) {
      setLoadingProfile(null);
      return;
    }

    onProfileLoaded({
      assetData: new Uint8Array(buffer),
      configIni: ini,
      settings,
    });
    await profileStore.setLastProfile(profile.id);
    await profileStore.updateLastPlayed(profile.id);
    setLoadingProfile(null);
  }, [onGameClear, onProfileLoaded, setActiveProfile, setLoadingProfile, store]);
};

export { useLoadProfileForGame };
