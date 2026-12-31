/* @layer renderer-app @kind logic */
import type { CountedEngine } from '@rotp/mod-rules';
import { liveProof } from '@app/game/race-proof/live-proof';
import { RULES_SEED } from './rules.constants';
import type { WantedRules } from './rules.type';
import { savedMemory } from './saved-memory';

const logRules = ({ sha256 }: CountedEngine, wanted: readonly WantedRules[]): void => {
  liveProof.current?.recorder.mods({
    engine: sha256,
    seed: RULES_SEED,
    list: wanted.map(({ id, version, code, allowed, settings, numbers }) => ({ id, version, code: new TextEncoder().encode(code), allowed, settings, ...numbers })),
    files: savedMemory.files(),
  });
};

export { logRules };
