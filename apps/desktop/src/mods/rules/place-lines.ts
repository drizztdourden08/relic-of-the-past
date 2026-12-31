/* @layer renderer-app @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { numberLines } from '@rotp/mod-rules';
import type { RuleLines } from '@rotp/mod-rules';
import { linesFor } from '@rotp/mods';
import { setModLines } from '@app/game/session-dialogue';
import type { WantedRules } from './rules.type';
import { saidLinesOf } from './said-lines-of';

const placeLines = (module: EmscriptenModule, wanted: readonly WantedRules[]): RuleLines[] => {
  const said = wanted.some(({ lines }) => Object.keys(lines).length > 0) ? saidLinesOf(module) : null;
  const rows = wanted.map(({ lines }) => (said === null ? [] : linesFor(lines, said)));
  setModLines(rows.flat().map(([, speech]) => ({ speech })));
  return numberLines(rows.map((mod) => mod.map(([key]) => key)));
};

export { placeLines };
