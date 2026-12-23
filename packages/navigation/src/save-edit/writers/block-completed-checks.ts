/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { computeCompletedChecks } from '../../tracker/completed-checks-core';
import { blockReaders } from './block-readers';

const neverArmed = (): boolean => false;

/** The checks a save block reads as done, by the tracker's own rules. */
const blockCompletedChecks = (block: Uint8Array): Set<CheckId> => computeCompletedChecks(blockReaders(block), neverArmed);

export { blockCompletedChecks };
