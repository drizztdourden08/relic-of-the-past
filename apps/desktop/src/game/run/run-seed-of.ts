/* @layer bridge-wasm @kind logic */
import { canonicalJson, sha256Hex, shortCode } from '@rotp/run-record';
import type { RunSeed } from '@rotp/run-record';
import type { ProfileRandomizerConfig } from '@app/profiles/types';

const runSeedOf = ({ mode, seed, options }: ProfileRandomizerConfig): RunSeed => ({
  kind: mode === 'local' ? 'local' : 'online',
  name: seed,
  options: shortCode(sha256Hex(canonicalJson(options.values))),
  placement: null,
});

export { runSeedOf };
