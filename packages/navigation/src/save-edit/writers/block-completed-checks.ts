/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { computeCompletedChecks } from '../../tracker/completed-checks-core';
import { blockDungeonSave, withDungeonNotices } from '../../tracker/dungeon-notices';
import { normalPlacement } from '../../tracker/normal-placement-ref';
import { blockReaders } from './block-readers';

const neverArmed = (): boolean => false;

const blockCompletedChecks = (block: Uint8Array): Set<CheckId> =>
  withDungeonNotices(computeCompletedChecks(blockReaders(block), neverArmed), {
    save: blockDungeonSave(block),
    layout: normalPlacement(),
    placement: null,
  });

export { blockCompletedChecks };
