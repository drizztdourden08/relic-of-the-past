/* @layer packages @kind logic */
import type { RuleHook, RuleStop } from '../box/rules-box.type';
import { eventsBetween } from './events-between';
import { HOOK_BITS } from './hook-bits.constants';
import type { ActiveRules, HookDispatcher, HookDispatcherInput } from './hook-dispatcher.type';
import { lookAtGame } from './look-at-game';
import { notesOf } from './notes-of';
import { rowsByHook } from './rows-by-hook';
import { SPRITE_TYPE_SHIFT } from './sprite-about.constants';

const createHookDispatcher = ({ order, game, kept, onStop, onTold, onMoves }: HookDispatcherInput): HookDispatcher => {
  const hooks = Object.entries(HOOK_BITS) as [RuleHook, number][];
  const hookOf = new Map(hooks.map(([hook, bit]) => [bit, hook]));
  let running = order;
  let rows = rowsByHook(running);
  let frame = kept?.frame ?? 0;
  let seen = kept?.seen ?? null;
  const rowsOf = (hook: RuleHook): readonly ActiveRules[] => rows.get(hook) ?? [];

  const stop = (row: ActiveRules, why: RuleStop, text: string): void => {
    running = running.filter((one) => one !== row);
    rows = rowsByHook(running);
    onStop({ modId: row.modId, why, text });
  };
  const ask = (row: ActiveRules, hook: RuleHook, value: number, about: number): number => {
    const answer = row.box.run({ hook, value, about, frame, game: game() });
    if (!answer.ok) {
      stop(row, answer.why, answer.text);
      return value;
    }
    answer.told.forEach((message) => { onTold(row.modId, message); });
    if (answer.moves.length > 0) onMoves(answer.moves);
    return answer.value;
  };
  const pass = (hook: RuleHook, value: number, about: number): number =>
    rowsOf(hook).reduce((current, row) => ask(row, hook, current, about), value);
  const takeOver = (about: number): number => {
    const taker = [...rowsOf('sprite')].reverse().find(({ box }) => box.sprites.includes(about >> SPRITE_TYPE_SHIFT));
    return taker === undefined ? 0 : ask(taker, 'sprite', 0, about);
  };
  const endFrame = (): void => {
    const now = lookAtGame(game(), seen);
    if (seen !== null) eventsBetween(seen, now, game()).forEach(({ hook, value, about }) => { rowsOf(hook).forEach((row) => { ask(row, hook, value, about); }); });
    seen = now;
    rowsOf('frame').forEach((row) => { ask(row, 'frame', 0, 0); });
    frame += 1;
  };

  return {
    answer: (bit, value, about) => {
      const hook = hookOf.get(bit);
      if (hook === undefined) return value;
      if (hook === 'sprite') return takeOver(about);
      if (hook !== 'frame') return pass(hook, value, about);
      endFrame();
      return value;
    },
    wanted: () => (running.length === 0 ? 0 : hooks.reduce((bits, [hook, bit]) => (rowsOf(hook).length === 0 ? bits : bits | bit), HOOK_BITS.frame)),
    sprites: () => [...new Set(rowsOf('sprite').flatMap(({ box }) => [...box.sprites]))],
    memory: () => ({ memory: notesOf(running, (row, text) => { stop(row, 'fault', text); }), frame, seen }),
  };
};

export { createHookDispatcher };
