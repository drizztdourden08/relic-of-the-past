/* @layer packages @kind logic */
import type { RuleHook, RuleStop } from '../box/rules-box.type';
import { ALWAYS_ASKED } from './create-rules-in-play.constants';
import { HOOK_BITS } from './hook-bits.constants';
import type { ActiveRules, RulesMemory } from './hook-dispatcher.type';
import { notesOf } from './notes-of';
import { openRows } from './open-rows';
import { rowsByHook } from './rows-by-hook';
import type { RulesInPlay, RulesInPlayInput } from './rules-in-play.type';
import { SPRITE_TYPE_SHIFT } from './sprite-about.constants';
import { waitingMoves } from './waiting-moves';

const createRulesInPlay = (input: RulesInPlayInput): RulesInPlay => {
  const { sources, game, frame, onStop, onTold, onMoves, onLost } = input;
  const stopped = new Set<string>();
  let running: readonly ActiveRules[] = [];
  let rows = rowsByHook(running);
  const rowsOf = (hook: RuleHook): readonly ActiveRules[] => rows.get(hook) ?? [];
  const set = (next: readonly ActiveRules[]): void => {
    running = next;
    rows = rowsByHook(next);
  };
  const stop = (modId: string, why: RuleStop, text: string): void => {
    stopped.add(modId);
    set(running.filter((row) => row.modId !== modId));
    onStop({ modId, why, text });
  };
  const fault = (modId: string, text: string): void => { stop(modId, 'fault', text); };
  const ask = (row: ActiveRules, hook: RuleHook, value: number, about: number): number => {
    const answer = row.box.run({ hook, value, about, frame: frame(), game: game() });
    if (!answer.ok) {
      stop(row.modId, answer.why, answer.text);
      return value;
    }
    answer.told.forEach((message) => { onTold(row.modId, message); });
    const lost = answer.moves.length === 0 ? 0 : onMoves(waitingMoves(hook, answer.moves));
    if (lost > 0) onLost?.(row.modId, lost);
    return answer.value;
  };
  const wanted = (): number => (Object.entries(HOOK_BITS) as [RuleHook, number][])
    .reduce((bits, [hook, bit]) => (rowsOf(hook).length === 0 ? bits : bits | bit), ALWAYS_ASKED);

  return {
    open: (memory) => { set(openRows({ sources: sources.filter(({ modId }) => !stopped.has(modId)), memory, onFault: fault })); },
    notes: (): RulesMemory['memory'] => notesOf(running, (row, text) => { fault(row.modId, text); }),
    pass: (hook, value, about) => rowsOf(hook).reduce((current, row) => ask(row, hook, current, about), value),
    tell: (hook, value, about) => { rowsOf(hook).forEach((row) => { ask(row, hook, value, about); }); },
    takeOver: (about) => {
      const taker = [...rowsOf('sprite')].reverse().find(({ box }) => box.sprites.includes(about >> SPRITE_TYPE_SHIFT));
      return taker === undefined ? 0 : ask(taker, 'sprite', 0, about);
    },
    wanted: () => (running.length === 0 ? 0 : wanted()),
    sprites: () => [...new Set(rowsOf('sprite').flatMap(({ box }) => [...box.sprites]))],
    change: (modId, settings) => { running.find((row) => row.modId === modId)?.box.change(settings); },
  };
};

export { createRulesInPlay };
