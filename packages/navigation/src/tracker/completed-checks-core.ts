/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckGameId, CheckId, CheckRecord } from '@rotp/game-data';
import { isEventFactMet, isOutOfBedFallbackMet, isOverworldFactMet, isProgressFactMet, isRoomFactMet } from './check-facts';
import { resolveDerivedChecks } from './derived-checks';
import { completionBitOf, isPossessionByte } from '@rotp/randomizer';
import type { ProgressReaders } from './completed-checks-core.type';

const isFlagFactMet = (gameId: CheckGameId, readers: ProgressReaders): boolean => {
  const { readRoomWord, readOwByte } = readers;
  if (readRoomWord && isRoomFactMet(gameId, readRoomWord)) return true;
  return Boolean(readOwByte && isOverworldFactMet(gameId, readOwByte));
};

const isProgressOrEventMet = (gameId: CheckGameId, readers: ProgressReaders): boolean => {
  const { readProgByte, readEventByte = null } = readers;
  if (readProgByte && (isProgressFactMet(gameId, readProgByte) || isOutOfBedFallbackMet(gameId, readProgByte))) return true;
  return Boolean(readEventByte && isEventFactMet(gameId, readEventByte));
};

const isFactMet = ({ gameId }: CheckRecord, readers: ProgressReaders): boolean => {
  if (readers.isSeed === true && isPossessionByte(gameId.bufferIndex)) return false;
  return isFlagFactMet(gameId, readers) || isProgressOrEventMet(gameId, readers);
};

const isBitSet = (
  { bufferIndex, mask }: { bufferIndex: number; mask: number },
  readProgByte: ProgressReaders['readProgByte'],
): boolean => Boolean(readProgByte && (readProgByte(bufferIndex) & mask) !== 0);

const computeCompletedChecks = (
  readers: ProgressReaders,
  isArmed: (checkId: string) => boolean,
): Set<CheckId> => {
  const { readProgByte, inventory = null, isSeed = false } = readers;
  const completed = new Set<CheckId>();
  const onOwnProof = new Set<CheckId>();
  const checks = all('check');
  for (const check of checks) {
    const realBit = isArmed(check.id) ? completionBitOf(check.id) : undefined;
    if (realBit !== undefined || (isSeed && check.fallback !== undefined)) onOwnProof.add(check.id);
    const isDone = realBit === undefined ? isFactMet(check, readers) : isBitSet(realBit, readProgByte);
    if (isDone) completed.add(check.id);
  }
  return resolveDerivedChecks(completed, inventory, checks, onOwnProof);
};

export { computeCompletedChecks };
export type { ProgressReaders } from './completed-checks-core.type';
