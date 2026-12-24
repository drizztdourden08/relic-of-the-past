/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { checkWritesOf } from '@rotp/navigation';
import type { WriteRefusal } from '@rotp/navigation';
import type { CheckRefusals } from './studio-tab.type';

const refusalsOf = (block: Uint8Array, done: boolean, isAsked: (id: CheckId) => boolean): [CheckId, WriteRefusal][] => (
  all('check').filter(({ id }) => isAsked(id)).flatMap((check) => {
    const plan = checkWritesOf(check, block, done);
    return 'refusal' in plan ? [[check.id, plan.refusal]] : [];
  })
);

let fixed: CheckRefusals | null = null;

const checkRefusals = (block: Uint8Array, completed: ReadonlySet<CheckId>): CheckRefusals => {
  fixed ??= new Map(refusalsOf(block, true, () => true));
  return new Map([...fixed, ...refusalsOf(block, false, (id) => completed.has(id))]);
};

export { checkRefusals };
