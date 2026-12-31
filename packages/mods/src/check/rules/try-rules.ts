/* @layer packages @kind logic */
import { RuleError } from '@rotp/mod-rules';
import type { RuleHook, RulesBox } from '@rotp/mod-rules';
import { GAME_BYTES, NO_CALL, NOTE_EVERY_FRAMES, SPRITE_TYPE_SHIFT, TRIAL_CALLS, TRIAL_FRAMES, TRIAL_PLACES } from './trial.constants';
import type { Trial, TrialStop } from './trial.type';

const callsOf = (box: RulesBox, hook: RuleHook): { value: number; about: number }[] =>
  (hook === 'sprite' ? box.sprites.map((type) => ({ value: 0, about: type << SPRITE_TYPE_SHIFT })) : [TRIAL_CALLS[hook] ?? NO_CALL]);

const memoryStop = (box: RulesBox): TrialStop | null => {
  try {
    box.note();
    return null;
  } catch (error) {
    if (!(error instanceof RuleError)) throw error;
    return { hook: 'memory', text: error.message, line: error.line };
  }
};

const runFrame = (box: RulesBox, hooks: readonly RuleHook[], frame: number, game: Uint8Array): TrialStop | null => {
  for (const hook of hooks) {
    for (const call of callsOf(box, hook)) {
      const answer = box.run({ hook, ...call, frame, game });
      if (!answer.ok) return { hook, text: answer.text, line: answer.line };
    }
  }
  return null;
};

const gameAt = (frame: number): Uint8Array => {
  const game = new Uint8Array(GAME_BYTES);
  TRIAL_PLACES[Math.floor(frame * TRIAL_PLACES.length / TRIAL_FRAMES)]?.forEach(([at, value]) => { game[at] = value; });
  return game;
};

const tryRules = (box: RulesBox, asked: readonly string[]): Trial => {
  const hooks = box.hooks.filter((hook) => asked.includes(hook));
  let steps = 0;
  for (let frame = 0; frame < TRIAL_FRAMES; frame += 1) {
    const stop = runFrame(box, hooks, frame, gameAt(frame));
    if (stop !== null) return { steps, stop };
    if (hooks.length > 0) steps = Math.max(steps, box.steps());
    const full = frame % NOTE_EVERY_FRAMES === 0 ? memoryStop(box) : null;
    if (full !== null) return { steps, stop: full };
  }
  return { steps, stop: null };
};

export { tryRules };
