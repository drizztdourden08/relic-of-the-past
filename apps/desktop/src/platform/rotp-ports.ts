/* @layer renderer-other @kind logic */
import type { ModulePorts } from '@drizztdourden08/brock-react';
import { createElectronBuilds } from './electron/electron-builds';
import { createElectronFiles } from './electron/electron-files';
import { createElectronSprites } from './electron/electron-sprites';
import { createCapacitorBuilds } from './hosts/capacitor/program-files';
import { createCapacitorSprites } from './hosts/capacitor/sprites';

const rotpPorts = (): ModulePorts => ({
  electron: {
    files: createElectronFiles,
    sprites: createElectronSprites,
    builds: createElectronBuilds,
  },
  capacitor: {
    sprites: createCapacitorSprites,
    builds: createCapacitorBuilds,
  },
});

export { rotpPorts };
