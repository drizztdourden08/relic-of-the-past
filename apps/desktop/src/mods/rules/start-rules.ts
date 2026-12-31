/* @layer renderer-other @kind logic */
import { getModule } from '@rotp/game-core';
import type { StateStampMods } from '@rotp/game-core';
import { modGameMemory, modMoveList } from '@rotp/mod-rules';
import { noteRulesOfMods } from '@app/game/run/note-rules-of-mods';
import { connectRules } from './connect-rules';
import { logRules } from './log-rules';
import { openRules } from './open-rules';
import { placeLines } from './place-lines';
import { ruleEngine } from './rule-engine';
import { rulesNow } from './rules-now';
import type { WantedRules } from './rules.type';

const latest: { wanted: readonly WantedRules[] } = { wanted: [] };

const startRules = async (wanted: readonly WantedRules[], kept: () => StateStampMods | null): Promise<void> => {
  latest.wanted = wanted;
  const engine = wanted.length === 0 ? null : await ruleEngine();
  const module = getModule();
  if (latest.wanted !== wanted || module === null) return;
  const lines = placeLines(module, wanted);
  rulesNow.running = engine === null ? null : openRules({ engine, wanted, lines, kept: kept(), game: modGameMemory(module), onMoves: modMoveList(module) });
  if (engine !== null) logRules(engine, wanted, lines);
  connectRules(module, rulesNow.running);
  if (rulesNow.running !== null) noteRulesOfMods();
};

export { startRules };
