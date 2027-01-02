/* @layer packages @kind logic */
import { openRulesBox } from '../box/open-rules-box';
import { modGameMemory } from '../core/mod-game-memory';
import { modMoveList } from '../core/mod-move-list';
import type { RulesCore } from '../core/rules-core.type';
import { createHookDispatcher } from '../dispatcher/create-hook-dispatcher';
import { fileMemories } from './file-memories';
import type { FileMemories } from './file-memories.type';
import type { ReplayRulesInput } from './replay-rules.type';

const nothing = (): void => undefined;

const replayRules = (core: RulesCore, { module, seed, list, files }: ReplayRulesInput): FileMemories => {
  const memories = fileMemories(files);
  const { answer } = createHookDispatcher({
    sources: list.map(({ id, code, allowed, settings, lines, rooms, people, items }) => ({ modId: id, allowed, open: (note) => openRulesBox({ module, code, seed, settings, lines, rooms, people, items, note }) })),
    kept: null,
    game: modGameMemory(core),
    memoryOfFile: memories.of,
    onSaved: memories.keep,
    onMoves: modMoveList(core),
    onStop: nothing,
    onTold: nothing,
  });
  core.onModHook = answer;
  return memories;
};

export { replayRules };
