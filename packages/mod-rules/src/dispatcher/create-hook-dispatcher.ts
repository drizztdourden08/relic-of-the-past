/* @layer packages @kind logic */
import type { RuleHook, RuleStop } from '../box/rules-box.type';
import { checksumOfFile } from './checksum-of-file';
import { eventsBetween } from './events-between';
import { HOOK_BITS } from './hook-bits.constants';
import type { ActiveRules, HookDispatcher, HookDispatcherInput, RulesMemory } from './hook-dispatcher.type';
import { lookAtGame } from './look-at-game';
import { notesOf } from './notes-of';
import { openRows } from './open-rows';
import { rowsByHook } from './rows-by-hook';
import { SPRITE_TYPE_SHIFT } from './sprite-about.constants';

const createHookDispatcher = (input: HookDispatcherInput): HookDispatcher => {
  const { sources, game, kept: first, memoryOfFile, onSaved, onStop, onTold, onMoves } = input;
  const hooks = Object.entries(HOOK_BITS) as [RuleHook, number][];
  const hookOf = new Map(hooks.map(([hook, bit]) => [bit, hook]));
  const stopped = new Set<string>();
  let running: readonly ActiveRules[] = [];
  let rows = rowsByHook(running);
  let frame = 0;
  let seen: RulesMemory['seen'] = null;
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
  const restore = (given: RulesMemory | null): void => {
    const kept = given ?? memoryOfFile(checksumOfFile(game()));
    frame = kept?.frame ?? 0;
    seen = given?.seen ?? null;
    set(openRows({ sources: sources.filter(({ modId }) => !stopped.has(modId)), memory: kept?.memory ?? {}, onFault: fault }));
  };
  const memory = (): RulesMemory => ({ memory: notesOf(running, (row, text) => { fault(row.modId, text); }), frame, seen });

  const ask = (row: ActiveRules, hook: RuleHook, value: number, about: number): number => {
    const answer = row.box.run({ hook, value, about, frame, game: game() });
    if (!answer.ok) {
      stop(row.modId, answer.why, answer.text);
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
  const tell = (hook: RuleHook, value: number, about: number): void => { rowsOf(hook).forEach((row) => { ask(row, hook, value, about); }); };
  const endFrame = (): void => {
    const now = lookAtGame(game(), seen);
    if (seen !== null) eventsBetween(seen, now, game()).forEach(({ hook, value, about }) => { tell(hook, value, about); });
    seen = now;
    tell('frame', 0, 0);
    frame += 1;
  };
  const watchers: Partial<Record<RuleHook, (about: number) => void>> = {
    frame: endFrame,
    saved: (about) => {
      tell('saved', 0, about);
      onSaved(checksumOfFile(game()), memory());
    },
    opened: (about) => {
      restore(null);
      tell('opened', 0, about);
    },
  };

  restore(first);
  return {
    answer: (bit, value, about) => {
      const hook = hookOf.get(bit);
      if (hook === undefined) return value;
      if (hook === 'sprite') return takeOver(about);
      const watch = watchers[hook];
      if (watch === undefined) return pass(hook, value, about);
      watch(about);
      return value;
    },
    wanted: () => (running.length === 0 ? 0 : hooks.reduce((bits, [hook, bit]) => (rowsOf(hook).length === 0 ? bits : bits | bit), HOOK_BITS.frame | HOOK_BITS.saved | HOOK_BITS.opened)),
    sprites: () => [...new Set(rowsOf('sprite').flatMap(({ box }) => [...box.sprites]))],
    memory,
    restore,
    change: (modId, settings) => { running.find((row) => row.modId === modId)?.box.change(settings); },
  };
};

export { createHookDispatcher };
