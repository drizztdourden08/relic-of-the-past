/* @layer renderer-app @kind logic */
import type { DevToolResult } from '../dev-tools/dev-tools.type';
import { actionEffect } from './action-effect';
import { ACTION_GOALS } from './action-rules.constants';
import { actionScene } from './action-scene';
import { CORE_STOPPED } from './hand-play.constants';
import type { ActionOrder } from './play-action.type';
import { playButton } from './play-button';

const playAction = async ({ core, pad, action, play }: ActionOrder): Promise<DevToolResult> => {
  const before = actionScene(core);
  if (!(await playButton(pad, play))) return { ok: false, error: CORE_STOPPED };
  const after = actionScene(core);
  const effect = actionEffect(before, after);
  const goal = ACTION_GOALS[action];
  const result = {
    action,
    button: play.button,
    direction: play.direction ?? null,
    frames: play.frames,
    then: play.idle,
    effect,
    carrying: after.carrying,
    from: before.world,
    to: after.world,
  };
  return goal === undefined || goal.effects.includes(effect)
    ? { ok: true, ...result }
    : { ok: false, error: `${goal.miss} (effect ${effect})`, ...result };
};

export { playAction };
