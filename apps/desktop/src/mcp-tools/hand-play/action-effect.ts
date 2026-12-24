/* @layer renderer-app @kind logic */
import type { ActionEffect, ActionScene } from './action-scene.type';

const textEffect = (before: ActionScene, after: ActionScene): ActionEffect | null => {
  if (after.dialogueOpen) return 'dialogue';
  return before.dialogueOpen ? 'dialogue-closed' : null;
};

const bodyEffect = (before: ActionScene, after: ActionScene): ActionEffect => {
  if (after.carrying !== before.carrying) return after.carrying ? 'lifted' : 'released';
  return after.world.x === before.world.x && after.world.y === before.world.y ? 'none' : 'moved';
};

const actionEffect = (before: ActionScene, after: ActionScene): ActionEffect => {
  if (after.changing || after.key !== before.key) return 'screen-change';
  if (after.pickup && !before.pickup) return 'item';
  return textEffect(before, after) ?? bodyEffect(before, after);
};

export { actionEffect };
