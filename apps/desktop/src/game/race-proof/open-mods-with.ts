/* @layer renderer-lib @kind logic */
import { RULE_HOOKS, replayRules } from '@rotp/mod-rules';
import type { CountedEngine, FileMemory } from '@rotp/mod-rules';
import type { OpenMods } from '@rotp/run-proof';

const openModsWith = (engine: CountedEngine | null): OpenMods => (core, { engine: used, seed, list, files }) => {
  if (engine?.sha256 !== used) return { files: () => [] };
  return replayRules(core, {
    module: engine.module,
    seed,
    files: files as readonly FileMemory[],
    list: list.map(({ id, code, allowed, settings, lines, rooms, people, items }) => ({ id, code: new TextDecoder().decode(code), allowed: RULE_HOOKS.filter((hook) => allowed.includes(hook)), settings, lines, rooms, people, items })),
  });
};

export { openModsWith };
