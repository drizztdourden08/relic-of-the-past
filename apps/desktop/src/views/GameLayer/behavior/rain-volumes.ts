/* @layer renderer-components @kind logic */
import type { VolumeSettings } from './rain-volumes.type';

const rainVolumes = (settings: VolumeSettings | null): { ambient: number; effects: number } => {
  if (!settings?.perGroupVolume) return { ambient: 1, effects: 1 };
  const { ambientMuted, ambientVolume, sfxMuted, sfxVolume } = settings;
  return { ambient: ambientMuted ? 0 : ambientVolume / 100, effects: sfxMuted ? 0 : sfxVolume / 100 };
};

export { rainVolumes };
