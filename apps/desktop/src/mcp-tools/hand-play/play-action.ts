/* @layer renderer-app @kind logic */
import type { DevToolResult } from '../dev-tools/dev-tools.type';
import { actionEffect } from './action-effect';
import { actionMiss } from './action-miss';
import { ACTION_GOALS } from './action-rules.constants';
import { actionScene } from './action-scene';
import { CORE_STOPPED } from './hand-play.constants';
import type { ActionOrder } from './play-action.type';
import { playButton } from './play-button';

const playAction = async ({ core, pad, action, play }: ActionOrder): Promise<DevToolResult> => {
  const before = actionScene(core);
  const end = await playButton({ core, pad, play });
  if (end.stop === 'core-stopped') return { ok: false, error: CORE_STOPPED };
  const after = actionScene(core);
  const effect = actionEffect(before, after);
  const miss = actionMiss(ACTION_GOALS[action], effect, end);
  const result = {
    action,
    button: play.button,
    direction: play.direction ?? null,
    frames: play.frames,
    then: play.idle,
    ran: end.ran,
    interrupted: end.stop,
    partial: end.stop === 'time-limit',
    effect,
    carrying: after.carrying,
    from: before.world,
    to: after.world,
  };
  return miss === null ? { ok: true, ...result } : { ok: false, error: miss, ...result };
};

export { playAction };
