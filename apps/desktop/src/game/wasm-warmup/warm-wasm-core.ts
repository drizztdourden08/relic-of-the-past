/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { loadGlueScript, warmupState } from '@rotp/game-core';
import { loadWasmBytes } from './load-wasm-bytes';
import type { WarmReport } from '@rotp/game-core';

const warmWasmCore = (report: WarmReport): Promise<void> => {
  if (warmupState.warmPromise) return warmupState.warmPromise;
  warmupState.warmPromise = (async () => {
    try {
      report({ phase: 'glue', ratio: null });
      await loadGlueScript();

      report({ phase: 'fetch', ratio: 0 });
      const bytes = await loadWasmBytes((ratio) => report({ phase: 'fetch', ratio }));

      report({ phase: 'compile', ratio: null });
      warmupState.compiledModule = await WebAssembly.compile(bytes);

      report({ phase: 'ready', ratio: 1 });
      log.wasm('Game core warmed (compiled) in background');
    } catch (e) {
      report({ phase: 'error', ratio: null });
      log.error(`WASM warmup failed: ${e instanceof Error ? e.message : e}`);
    }
  })();
  return warmupState.warmPromise;
};

export { warmWasmCore };
