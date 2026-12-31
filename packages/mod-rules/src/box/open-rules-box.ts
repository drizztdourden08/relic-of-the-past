/* @layer packages @kind logic */
import { openEngine } from '../engine/open-engine';
import { RuleError } from '../engine/rule-error';
import { applyWrites } from './apply-writes';
import { MOST_NOTE_BYTES, STEPS_PER_FRAME, STEPS_TO_LOAD } from './box-limits.constants';
import { EXCHANGE_WORDS, GAME_MEMORY_BYTES, SLOT } from './exchange.constants';
import { RULE_HOOKS } from './hooks.constants';
import { INSIDE } from './inside.constants';
import { loaded } from './loaded';
import { movesIn } from './moves-in';
import type { RuleAnswer, RuleMessage, RulesBox, RulesBoxInput, RuleWishes } from './rules-box.type';
import { stopOf } from './stop-of';

const openRulesBox = ({ module, code, seed, settings, note }: RulesBoxInput): RulesBox => {
  const engine = openEngine(module, STEPS_TO_LOAD);
  const inside = engine.evaluate(INSIDE, 'app');
  const part = (name: string): number => engine.property(inside, name);
  const [run, ready, told, save, load, set] = [part('run'), part('ready'), part('told'), part('save'), part('load'), part('set')];
  const gameAt = engine.bytesAt(part('game'));
  const exchangeAt = engine.bytesAt(part('exchange'));
  const read = (from: number): string => {
    const value = engine.call(from);
    const text = engine.text(value);
    engine.free(value);
    return text;
  };
  const give = (to: number, text: string): void => {
    const value = engine.string(text);
    engine.free(engine.call(to, [value]));
    engine.free(value);
  };

  give(set, JSON.stringify(settings));
  const wishes = loaded(engine, () => {
    engine.free(engine.evaluate(code, 'rules.js'));
    return JSON.parse(read(ready)) as RuleWishes | null;
  });
  if (wishes === null) throw new RuleError('rules.js never called defineRules.');
  if (note !== undefined) give(load, note);

  let buffer: ArrayBuffer | null = null;
  let game = new Uint8Array();
  let exchange = new Int32Array();
  const look = (): void => {
    if (buffer === engine.memory()) return;
    buffer = engine.memory();
    game = new Uint8Array(buffer, gameAt, GAME_MEMORY_BYTES);
    exchange = new Int32Array(buffer, exchangeAt, EXCHANGE_WORDS);
  };
  const messages = (): RuleMessage[] => {
    if (exchange[SLOT.told] === 0) return [];
    return (JSON.parse(read(told)) as [string, unknown][]).map(([name, value]) => ({ name, value }));
  };

  let frameOfSteps = -1;
  let stopped: RuleAnswer | null = null;
  return {
    hooks: wishes.hooks,
    sprites: wishes.sprites,
    steps: () => STEPS_PER_FRAME - engine.stepsLeft(),
    note: () => {
      engine.allowSteps(STEPS_TO_LOAD);
      frameOfSteps = -1;
      const text = read(save);
      if (new TextEncoder().encode(text).length > MOST_NOTE_BYTES) throw new RuleError(`The memory of the rules is larger than ${MOST_NOTE_BYTES} bytes.`);
      return text;
    },
    change: (values) => {
      engine.allowSteps(STEPS_TO_LOAD);
      frameOfSteps = -1;
      give(set, JSON.stringify(values));
    },
    run: ({ hook, value, about, frame, game: outside }) => {
      if (stopped !== null) return stopped;
      if (frame !== frameOfSteps) {
        frameOfSteps = frame;
        engine.allowSteps(STEPS_PER_FRAME);
      }
      try {
        look();
        game.set(outside);
        exchange.set([RULE_HOOKS.indexOf(hook), value, about, frame, seed]);
        engine.free(engine.call(run));
        look();
        const sent = messages();
        applyWrites(exchange, outside);
        return { ok: true, value: exchange[SLOT.answered] === 0 ? value : exchange[SLOT.answer] ?? value, told: sent, moves: movesIn(exchange) };
      } catch (error) {
        stopped = stopOf(error, engine.stepsLeft());
        return stopped;
      }
    },
  };
};

export { openRulesBox };
