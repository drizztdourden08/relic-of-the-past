/* @layer renderer-app @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { numberLines } from '@rotp/mod-rules';
import type { RuleLines } from '@rotp/mod-rules';
import { linesFor } from '@rotp/mods';
import { setModLines } from '@app/game/session-dialogue';
import type { ModWorld } from './mod-world.type';
import { saidLinesOf } from './said-lines-of';

const placeLines = (module: EmscriptenModule, mods: ModWorld['mods']): Readonly<Record<string, RuleLines>> => {
  const said = mods.some(({ lines }) => Object.keys(lines).length > 0) ? saidLinesOf(module) : null;
  const rows = mods.map(({ lines }) => (said === null ? [] : linesFor(lines, said)));
  setModLines(rows.flat().map(([, speech]) => ({ speech })));
  const numbers = numberLines(rows.map((mod) => mod.map(([key]) => key)));
  return Object.fromEntries(mods.map(({ id }, at) => [id, numbers[at] ?? {}]));
};

export { placeLines };
