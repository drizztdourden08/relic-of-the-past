/* @layer renderer-components @kind types */
import type { GameSettings } from '@rotp/features';

type VolumeSettings = Pick<GameSettings, 'perGroupVolume' | 'ambientVolume' | 'ambientMuted' | 'sfxVolume' | 'sfxMuted'>;

export type { VolumeSettings };
