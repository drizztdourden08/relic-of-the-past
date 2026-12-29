/* @layer renderer-other @kind logic */
import type { ModulePorts } from '@drizztdourden08/brock-react';
import { createElectronBuilds } from './electron/electron-builds';
import { createElectronFiles } from './electron/electron-files';
import { createElectronRaceKeys } from './electron/electron-race-keys';
import { createElectronSprites } from './electron/electron-sprites';
import { createCapacitorBuilds } from './hosts/capacitor/program-files';
import { createCapacitorRaceKeys } from './hosts/capacitor/race-keys';
import { createCapacitorSprites } from './hosts/capacitor/sprites';

const rotpPorts = (): ModulePorts => ({
  electron: {
    files: createElectronFiles,
    sprites: createElectronSprites,
    builds: createElectronBuilds,
    raceKeys: createElectronRaceKeys,
  },
  capacitor: {
    sprites: createCapacitorSprites,
    builds: createCapacitorBuilds,
    raceKeys: createCapacitorRaceKeys,
  },
});

export { rotpPorts };
