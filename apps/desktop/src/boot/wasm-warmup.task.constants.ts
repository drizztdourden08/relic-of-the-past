/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { WarmPhase } from '@rotp/game-core';

const WASM_WARMUP_TIMEOUT_MS = 60_000;

const WARM_PHASE_TEXT: Readonly<Record<WarmPhase, Message>> = {
  glue: msg('views-game-layer:boot.engine'),
  fetch: msg('views-game-layer:boot.core'),
  compile: msg('views-game-layer:boot.compile'),
  ready: msg('views-game-layer:boot.ready'),
  error: msg('views-game-layer:boot.failed'),
};

export { WARM_PHASE_TEXT, WASM_WARMUP_TIMEOUT_MS };
