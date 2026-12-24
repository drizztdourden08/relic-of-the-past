/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { computeCompletedChecks } from '../../tracker/completed-checks-core';
import { blockReaders } from './block-readers';

const neverArmed = (): boolean => false;

const blockCompletedChecks = (block: Uint8Array): Set<CheckId> => computeCompletedChecks(blockReaders(block), neverArmed);

export { blockCompletedChecks };
