/* @layer bridge-wasm @kind logic */
import { all, evaluateRequirement, getCheck, getDungeon, membersOf } from '@rotp/game-data';
import type { CheckId, DungeonRecord, ItemId, Requirement } from '@rotp/game-data';
import type { FileState, PresetStep } from './preset.type';

interface Walk {
  state: FileState;
  steps: PresetStep[];
  seen: Set<string>;
}

type Visit = (walk: Walk, req: Requirement | undefined) => void;

type CountNeed = Extract<Requirement, { count: unknown }>['count'];

const prizeDungeonOf = (itemId: ItemId): DungeonRecord | undefined => all('dungeon').find(({ prizeCheckId }) => (
  prizeCheckId !== undefined && getCheck(prizeCheckId).vanillaItemIds.includes(itemId)
));

const visitDungeon = (walk: Walk, dungeon: DungeonRecord, visit: Visit): void => {
  if (walk.seen.has(dungeon.id)) return;
  walk.seen.add(dungeon.id);
  if (dungeon.bossCheckId !== undefined) visit(walk, getCheck(dungeon.bossCheckId).requirements);
  walk.steps.push({ dungeon });
};

const visitItem = (walk: Walk, itemId: ItemId, visit: Visit): void => {
  if (walk.state.inventory.has(itemId) || walk.seen.has(itemId)) return;
  walk.seen.add(itemId);
  const dungeon = prizeDungeonOf(itemId);
  if (dungeon === undefined) walk.steps.push({ itemId });
  else visitDungeon(walk, dungeon, visit);
};

const visitCheck = (walk: Walk, checkId: CheckId, visit: Visit): void => {
  if (walk.state.completed.has(checkId) || walk.seen.has(checkId)) return;
  walk.seen.add(checkId);
  const check = getCheck(checkId);
  visit(walk, check.derived ?? check.requirements);
  if (check.derivedDungeon !== undefined) visitDungeon(walk, getDungeon(check.derivedDungeon.dungeonId), visit);
  else if (check.derived === undefined) walk.steps.push({ check });
};

const visitCount = (walk: Walk, { groupId, n }: CountNeed, visit: Visit): void => {
  const members = membersOf(groupId);
  const held = members.filter((itemId) => walk.state.inventory.has(itemId)).length;
  const missing = members.filter((itemId) => !walk.state.inventory.has(itemId)).slice(0, Math.max(0, n - held));
  for (const itemId of missing) visitItem(walk, itemId, visit);
};

const visit: Visit = (walk, req) => {
  if (req === undefined || 'impossible' in req) return;
  if ('itemId' in req) visitItem(walk, req.itemId, visit);
  else if ('checkId' in req) visitCheck(walk, req.checkId, visit);
  else if ('count' in req) visitCount(walk, req.count, visit);
  else if ('allOf' in req) req.allOf.forEach((sub) => visit(walk, sub));
  else if (!evaluateRequirement(req, walk.state.inventory, walk.state.completed)) visit(walk, req.anyOf[0]);
};

/**
 * The steps that make a requirement true for a file, the deepest first: each check after
 * the ones it waits on. A pendant or a crystal is earned by clearing its dungeon. Of
 * several ways to meet a need, an already met one is kept, else the record's first one.
 */
const requirementClosure = (req: Requirement | undefined, state: FileState): PresetStep[] => {
  const walk: Walk = { state, steps: [], seen: new Set() };
  visit(walk, req);
  return walk.steps;
};

export { requirementClosure };
