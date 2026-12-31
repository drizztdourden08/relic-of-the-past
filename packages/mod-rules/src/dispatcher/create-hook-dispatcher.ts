/* @layer packages @kind logic */
import type { RuleHook } from '../box/rules-box.type';
import { HOOK_BITS } from './hook-bits.constants';
import { SPRITE_TYPE_SHIFT } from './sprite-about.constants';
import type { ActiveRules, HookDispatcher, HookDispatcherInput } from './hook-dispatcher.type';

const createHookDispatcher = ({ order, game, frame: firstFrame = 0, onStop, onTold }: HookDispatcherInput): HookDispatcher => {
  const hooks = Object.entries(HOOK_BITS) as [RuleHook, number][];
  let running = order;
  let frame = firstFrame;
  const askedBy = ({ box, allowed }: ActiveRules, hook: RuleHook): boolean => box.hooks.includes(hook) && allowed.includes(hook);
  const rowsOf = new Map<number, { hook: RuleHook; rows: readonly ActiveRules[] }>();
  const sort = (): void => {
    hooks.forEach(([hook, bit]) => rowsOf.set(bit, { hook, rows: running.filter((row) => askedBy(row, hook)) }));
  };
  const stop = (row: ActiveRules, why: 'steps' | 'fault', text: string): void => {
    running = running.filter((one) => one !== row);
    sort();
    onStop({ modId: row.modId, why, text });
  };
  const ask = (row: ActiveRules, hook: RuleHook, value: number, about: number): number => {
    const answer = row.box.run({ hook, value, about, frame, game: game() });
    if (!answer.ok) {
      stop(row, answer.why, answer.text);
      return value;
    }
    answer.told.forEach((message) => { onTold(row.modId, message); });
    return answer.value;
  };
  sort();
  return {
    answer: (bit, value, about) => {
      const asked = rowsOf.get(bit);
      if (asked === undefined) return value;
      const { hook, rows } = asked;
      if (hook === 'sprite') {
        const taker = rows.findLast(({ box }) => box.sprites.includes(about >> SPRITE_TYPE_SHIFT));
        return taker === undefined ? 0 : ask(taker, hook, value, about);
      }
      const answer = rows.reduce((current, row) => ask(row, hook, current, about), value);
      if (hook === 'frame') frame += 1;
      return answer;
    },
    wanted: () => (running.length === 0 ? 0 : hooks.reduce((bits, [, bit]) => (rowsOf.get(bit)?.rows.length ? bits | bit : bits), HOOK_BITS.frame)),
    sprites: () => [...new Set(rowsOf.get(HOOK_BITS.sprite)?.rows.flatMap(({ box }) => [...box.sprites]))],
    frame: () => frame,
    notes: () => Object.fromEntries(running.flatMap((row) => {
      try {
        return [[row.modId, row.box.note()]];
      } catch (error) {
        stop(row, 'fault', error instanceof Error ? error.message : String(error));
        return [];
      }
    })),
  };
};

export { createHookDispatcher };
