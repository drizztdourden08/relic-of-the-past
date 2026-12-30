/* @layer renderer-lib @kind types */
import type { EmscriptenModule } from '@rotp/game-core';
import type { SetupJob } from './race-setup.type';

interface SetupInput extends Pick<SetupJob, 'profile' | 'own' | 'assets'> {
  core: EmscriptenModule;
}

export type { SetupInput };
