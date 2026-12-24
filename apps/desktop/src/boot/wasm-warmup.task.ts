/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { defineBootTask } from '@drizztdourden08/brock-react';
import { warmWasmCore } from '@app/game/wasm-warmup';
import { WARM_PHASE_TEXT, WASM_WARMUP_TIMEOUT_MS } from './wasm-warmup.task.constants';

export default defineBootTask({
  label: msg('views-game-layer:boot.game-core'),
  weight: 3,
  timeoutMs: WASM_WARMUP_TIMEOUT_MS,
  run: ({ report }) => warmWasmCore(({ phase, ratio }) => {
    const detail = phase === 'fetch' && ratio
      ? msg('views-game-layer:boot.core-percent', { percent: Math.round(ratio * 100) })
      : WARM_PHASE_TEXT[phase];
    report(ratio ?? 0, detail);
  }),
});
