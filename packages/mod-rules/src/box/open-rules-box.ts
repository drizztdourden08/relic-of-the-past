/* @layer packages @kind logic */
import { openEngine } from '../engine/open-engine';
import { RuleError } from '../engine/rule-error';
import { applyWrites } from './apply-writes';
import { STEPS_PER_FRAME, STEPS_TO_LOAD } from './box-limits.constants';
import { SLOT } from './exchange.constants';
import { RULE_HOOKS } from './hooks.constants';
import { insideOf } from './inside-of';
import { loaded } from './loaded';
import { messagesIn } from './messages-in';
import { movesIn } from './moves-in';
import { noteIn } from './note-in';
import type { RuleAnswer, RulesBox, RulesBoxInput, RuleWishes } from './rules-box.type';
import { sharedMemory } from './shared-memory';
import { stopOf } from './stop-of';

const openRulesBox = ({ module, code, seed, settings, lines = {}, rooms = {}, people = {}, items = {}, note }: RulesBoxInput): RulesBox => {
  const engine = openEngine(module, STEPS_TO_LOAD);
  const inside = insideOf(engine);
  inside.give('set', JSON.stringify(settings));
  inside.give('lines', JSON.stringify(lines));
  inside.give('rooms', JSON.stringify(rooms));
  inside.give('people', JSON.stringify(people));
  inside.give('items', JSON.stringify(items));
  const wishes = loaded(engine, () => {
    engine.free(engine.evaluate(code, 'rules.js'));
    return JSON.parse(inside.read('ready')) as RuleWishes | null;
  });
  if (wishes === null) throw new RuleError('rules.js never called defineRules.');
  if (note !== undefined) inside.give('load', note);

  const shared = sharedMemory(engine, inside);
  let frameOfSteps = -1;
  let stopped: RuleAnswer | null = null;
  return {
    hooks: wishes.hooks,
    sprites: wishes.sprites,
    steps: () => STEPS_PER_FRAME - engine.stepsLeft(),
    note: () => {
      engine.allowSteps(STEPS_TO_LOAD);
      frameOfSteps = -1;
      return noteIn(inside.read('save'));
    },
    change: (values) => {
      engine.allowSteps(STEPS_TO_LOAD);
      frameOfSteps = -1;
      inside.give('set', JSON.stringify(values));
    },
    run: ({ hook, value, about, frame, game }) => {
      if (stopped !== null) return stopped;
      if (frame !== frameOfSteps) {
        frameOfSteps = frame;
        engine.allowSteps(STEPS_PER_FRAME);
      }
      try {
        const before = shared();
        before.game.set(game);
        before.exchange.set([RULE_HOOKS.indexOf(hook), value, about, frame, seed]);
        inside.run();
        const { exchange } = shared();
        const told = exchange[SLOT.told] === 0 ? [] : messagesIn(inside.read('told'));
        applyWrites(exchange, game);
        return { ok: true, value: exchange[SLOT.answered] === 0 ? value : exchange[SLOT.answer] ?? value, told, moves: movesIn(exchange) };
      } catch (error) {
        stopped = stopOf(error, engine.stepsLeft());
        return stopped;
      }
    },
  };
};

export { openRulesBox };
