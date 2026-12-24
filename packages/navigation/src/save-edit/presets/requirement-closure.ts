/* @layer bridge-wasm @kind logic */
import { all, evaluateRequirement, getCheck, getDungeon, membersOf } from '@rotp/game-data';
import type { CheckId, DungeonRecord, ItemId, Requirement } from '@rotp/game-data';
import { canBeMet } from './can-be-met';
import { entranceNeeds } from './entrance-needs';
import type { ClosureParams, CountNeed, PresetStep, Visit, Walk } from './preset.type';

const prizeDungeonOf = (itemId: ItemId): DungeonRecord | undefined => all('dungeon').find(({ prizeCheckId }) => (
  prizeCheckId !== undefined && getCheck(prizeCheckId).vanillaItemIds.includes(itemId)
));

const visitWayTo = (walk: Walk, dungeon: DungeonRecord, visit: Visit): void => {
  const way = `way:${dungeon.id}`;
  if (!walk.withWayThere || walk.seen.has(way)) return;
  walk.seen.add(way);
  visit(walk, entranceNeeds({ kind: 'dungeon-ready', dungeonId: dungeon.id }, dungeon));
};

const visitDungeon = (walk: Walk, dungeon: DungeonRecord, visit: Visit): void => {
  if (walk.seen.has(dungeon.id)) return;
  walk.seen.add(dungeon.id);
  visitWayTo(walk, dungeon, visit);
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
  if (check.dungeonId !== undefined) visitWayTo(walk, getDungeon(check.dungeonId), visit);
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
  else if (!evaluateRequirement(req, walk.state.inventory, walk.state.completed)) visit(walk, req.anyOf.find(canBeMet));
};

const requirementClosure = (req: Requirement | undefined, params: ClosureParams): PresetStep[] => {
  const walk: Walk = { ...params, steps: [], seen: new Set() };
  visit(walk, req);
  return walk.steps;
};

export { requirementClosure };
