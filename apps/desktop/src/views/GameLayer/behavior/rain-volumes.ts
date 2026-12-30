/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';

type Volumes = Pick<GameSettings, 'perGroupVolume' | 'ambientVolume' | 'ambientMuted' | 'sfxVolume' | 'sfxMuted'>;

const rainVolumes = (settings: Volumes | null): { ambient: number; effects: number } => {
  if (!settings?.perGroupVolume) return { ambient: 1, effects: 1 };
  const { ambientMuted, ambientVolume, sfxMuted, sfxVolume } = settings;
  return { ambient: ambientMuted ? 0 : ambientVolume / 100, effects: sfxMuted ? 0 : sfxVolume / 100 };
};

export { rainVolumes };
