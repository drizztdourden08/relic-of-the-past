/* @layer bridge-wasm @kind logic */
import { createGameCore } from '@drizztdourden08/brock-port-kit/renderer';
import type { CoreLog } from '@drizztdourden08/brock-port-kit/renderer';
import { FEATURES_BY_ID } from '@rotp/features';
import type { EmscriptenModule } from '@rotp/game-core';
import { log } from '../../log-bus';
import { coreConfigIni } from '../core-config-ini';
import { isGameModule } from '../lifecycle/is-game-module';
import { rotpPort } from '../port';
import { loadGlueScript, precompiledCore } from '../wasm-warmup';
import { DEVELOPER_GATE_WORD } from './build.constants';

const DEVELOPER_BIT = FEATURES_BY_ID.developerToolsEnabled?.bit ?? 0;

interface BuilderCore {
  module: EmscriptenModule;
  stop: () => void;
}

const errorsOnly: CoreLog = (text, level) => {
  if (level === 'error') log.core(text, 'error');
};

/**
 * Boots a core that belongs to one build: no canvas, so no window and no sound device, and
 * no main loop, so it only advances when the builder runs a frame. It reads `sram` as its
 * battery file and opens the developer-tools gate the teleport tools ask for.
 */
const bootBuilderCore = async (assets: Uint8Array, sram: Uint8Array): Promise<BuilderCore> => {
  const core = createGameCore(rotpPort, { precompiled: precompiledCore });
  await loadGlueScript();
  await core.initHeadless({ assets, config: coreConfigIni(undefined), sram, log: errorsOnly });
  const module = core.module();
  const { status, error } = core.state();
  if (status !== 'running' || !isGameModule(module)) {
    core.stop();
    throw new Error(error ?? 'The core did not start.');
  }
  module.ccall('WasmLoadSram', null, [], []);
  module.ccall('WasmSetGateWord', null, ['number', 'number'], [DEVELOPER_GATE_WORD, DEVELOPER_BIT]);
  return { module, stop: () => core.stop() };
};

export { bootBuilderCore };
export type { BuilderCore };
