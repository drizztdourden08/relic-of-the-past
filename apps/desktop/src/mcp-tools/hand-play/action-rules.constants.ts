/* @layer renderer-app @kind constants */
import type { ActionGoal, ActionNeed } from './action-rules.type';

const HANDS_FREE: ActionNeed = {
  holds: ({ carrying }) => !carrying,
  refusal: 'Link carries something, so this button would throw it: use the throw action first',
};

const SWORD_NEEDS: readonly ActionNeed[] = [
  { holds: ({ hasSword }) => hasSword, refusal: 'Link has no sword' },
  { holds: ({ bunny }) => !bunny, refusal: 'Link is a bunny and cannot swing a sword' },
  HANDS_FREE,
];

const ACTION_NEEDS: Readonly<Record<string, readonly ActionNeed[]>> = {
  sword: SWORD_NEEDS,
  spin: SWORD_NEEDS,
  dash: [{ holds: ({ hasBoots }) => hasBoots, refusal: 'Link has no boots, so he cannot dash' }, HANDS_FREE],
  lift: [HANDS_FREE],
  throw: [{ holds: ({ carrying }) => carrying, refusal: 'Link carries nothing to throw' }],
};

const ACTION_GOALS: Readonly<Record<string, ActionGoal>> = {
  dash: { effects: ['moved', 'screen-change', 'item', 'dialogue'], miss: 'Link did not move' },
  lift: {
    effects: ['lifted'],
    miss: 'nothing was lifted: Link must touch the thing and face it, and a rock needs its glove',
  },
  throw: { effects: ['released', 'screen-change'], miss: 'Link still carries the thing' },
  interact: {
    effects: ['dialogue', 'dialogue-closed', 'item', 'lifted', 'released', 'screen-change'],
    miss: 'A was pressed and no text, item, lift or screen change followed: Link must touch the thing and face it',
  },
};

const THROW_ACTION = 'throw';
const THROW_TRIES = 8;

export { ACTION_GOALS, ACTION_NEEDS, THROW_ACTION, THROW_TRIES };
