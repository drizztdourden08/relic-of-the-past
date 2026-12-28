/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckId, CheckRecord } from '@rotp/game-data';
import type { ItemKey } from '../../world/item-ids';
import type { LocationKey } from '../../world/location-key';
import type { PlanEntry } from '../physical-plan.type';
import { targetLocalIdOf } from '../plan-target-id';
import { completionBitOf } from '../randomizer-completion-bits';
import { classifyOverride } from './classify-override';

const pondGrantKeyOf = ({ kind, gameId }: CheckRecord): { roomId: number; vanillaItemId: number } | null => {
  const { room, itemId } = gameId;
  return kind === 'pond-slot' && room !== undefined && itemId !== undefined ? { roomId: room, vanillaItemId: itemId } : null;
};

const recordedVanillaRow = (location: LocationKey, item: ItemKey, checkId: CheckId | undefined): PlanEntry | null => {
  if (checkId === undefined || completionBitOf(checkId) === undefined) return null;
  const targetLocalId = targetLocalIdOf(item);
  if (targetLocalId === undefined) return null;
  const check = getCheck(checkId);
  const pondKey = pondGrantKeyOf(check);
  if (pondKey !== null) {
    return { location, item, checkId, planClass: 'override-npc', npcOverride: { ...pondKey, targetLocalId } };
  }
  return classifyOverride({ location, item, checkId, check, detection: null, detectionField: {}, targetLocalId });
};

export { recordedVanillaRow };
