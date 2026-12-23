/* @layer bridge-wasm @kind logic */
import { evaluateRequirement, getCheck } from '@rotp/game-data';
import type { CheckId, CheckRecord, ItemId, Requirement } from '@rotp/game-data';

interface FileState {
  inventory: ReadonlySet<ItemId>;
  completed: ReadonlySet<CheckId>;
}

const checkIdsOf = (req: Requirement | undefined, state: FileState): readonly CheckId[] => {
  if (req === undefined) return [];
  if ('checkId' in req) return [req.checkId];
  if ('allOf' in req) return req.allOf.flatMap((sub) => checkIdsOf(sub, state));
  if (!('anyOf' in req) || evaluateRequirement(req, state.inventory, state.completed)) return [];
  const [first] = req.anyOf;
  return checkIdsOf(first, state);
};

/**
 * The checks and events a record still waits on, the deepest first, so marking them in
 * order leaves each one's own needs met. Items are not checks and are left to the Items tab.
 * Of several ways to meet a need, the record's first one is taken.
 */
const neededChecks = (check: CheckRecord, inventory: ReadonlySet<ItemId>, completed: ReadonlySet<CheckId>): CheckRecord[] => {
  const state = { inventory, completed };
  const seen = new Set<CheckId>([check.id]);
  const order: CheckRecord[] = [];
  const visit = (record: CheckRecord): void => {
    for (const id of checkIdsOf(record.requirements, state)) {
      if (seen.has(id) || completed.has(id)) continue;
      seen.add(id);
      const next = getCheck(id);
      visit(next);
      order.push(next);
    }
  };
  visit(check);
  return order;
};

export { neededChecks };
