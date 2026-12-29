/* @layer bridge-wasm @kind logic */
import * as msuStore from '@app/storage/msu-store';
import { alttpMsuConfig, effectivePackManifest, groupVolume } from '@rotp/msu';
import { liveSettingsNow } from '../live-settings';
import { startMsuSession } from '../msu-session';
import type { PackSessionInput, Settings } from '@rotp/msu';

const readTrackBytes = async (packName: string, fileName: string): Promise<Uint8Array | null> => {
  try {
    const buffer = await msuStore.readMsuTrackFile(packName, fileName);
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
};

const startPackSession = (input: PackSessionInput): void => {
  const { packName, manifest, tracks, variant, settings } = input;
  const live = (): Settings => liveSettingsNow() ?? settings;
  startMsuSession({
    manifest: effectivePackManifest(alttpMsuConfig, packName, manifest, tracks),
    variant,
    loadBytes: (fileName) => readTrackBytes(packName, fileName),
    locateTrack: (fileName) => msuStore.locateMsuTrackFile(packName, fileName),
    musicVolume: () => groupVolume(live(), (s) => (s.musicMuted ? 0 : s.musicVolume)),
    sfxVolume: () => groupVolume(live(), (s) => (s.sfxMuted ? 0 : s.sfxVolume)),
    ambientVolume: () => groupVolume(live(), (s) => (s.ambientMuted ? 0 : s.ambientVolume)),
    resumeEnabled: () => live().resumeMSU,
    resetAtTitle: () => live().resetMSUAtTitle,
    replaceAmbient: settings.packReplaceAmbient && !settings.vanillaSafe,
    replaceSfx: settings.packReplaceSfx && !settings.vanillaSafe,
  });
};

export { startPackSession };
