/* @layer bridge-wasm @kind logic */
import { createGameCore } from '@drizztdourden08/brock-port-kit/renderer';
import type { CoreLog } from '@drizztdourden08/brock-port-kit/renderer';
import type { EmscriptenModule } from '@rotp/game-core';
import { log } from '../../log-bus';
import { coreConfigIni } from '../core-config-ini';
import { isGameModule } from '../lifecycle/is-game-module';
import { rotpPort } from '../port';
import { loadGlueScript, precompiledCore } from '../wasm-warmup';
import { DEVELOPER_BIT, DEVELOPER_GATE_WORD } from './build.constants';
import type { BuilderCore } from './build.type';
import { withQuietHooks } from './quiet-hooks';

const errorsOnly: CoreLog = (text, level) => {
  if (level === 'error') log.core(text, 'error');
};

const openFile = (module: EmscriptenModule): void => {
  module.ccall('WasmLoadSram', null, [], []);
  module.ccall('WasmSetGateWord', null, ['number', 'number'], [DEVELOPER_GATE_WORD, DEVELOPER_BIT]);
};

const bootBuilderCore = async (assets: Uint8Array, sram: Uint8Array): Promise<BuilderCore> => {
  await loadGlueScript();
  const core = createGameCore(rotpPort, { precompiled: precompiledCore });
  try {
    await core.initHeadless({ assets, config: coreConfigIni(undefined), sram, log: errorsOnly });
    const module = core.module();
    const { status, error } = core.state();
    if (status !== 'running' || !isGameModule(module)) throw new Error(error ?? 'The core did not start.');
    withQuietHooks(() => openFile(module));
    return { module, stop: () => core.stop() };
  } catch (error) {
    core.stop();
    throw error;
  }
};

export { bootBuilderCore };
