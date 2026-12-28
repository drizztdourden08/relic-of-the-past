/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { actionRefusal } from './action-refusal';
import { ACTION_NAMES } from './action-tool.constants';
import { ACTIONS } from './ground-items.constants';
import { DIRECTION_OPTIONS } from './hand-play.constants';
import type { Pad } from './hand-play.type';
import { passFade } from './pass-fade';
import { playAction } from './play-action';
import type { ActionReport, NamedAction } from './play-named-action.type';

const playNamedAction = async (core: DevCore, pad: Pad, order: NamedAction): Promise<ActionReport> => {
  const action = order.action.toLowerCase();
  const recipe = ACTIONS[action];
  if (!recipe) {
    const nearMatches = ACTION_NAMES.filter((name) => action !== '' && (name.includes(action) || action.includes(name)));
    return { ok: false, error: `unknown action "${action}": use one of ${ACTION_NAMES.join(', ')}`, nearMatches };
  }
  await passFade(core, pad);
  const refusal = actionRefusal(core, action);
  if (refusal) return { ok: false, error: refusal, action };
  return playAction({
    core,
    pad,
    action,
    play: {
      direction: DIRECTION_OPTIONS.find(({ value }) => value === order.direction)?.value,
      button: recipe.button,
      frames: order.frames ?? recipe.frames,
      idle: order.then ?? recipe.then,
    },
  });
};

export { playNamedAction };
