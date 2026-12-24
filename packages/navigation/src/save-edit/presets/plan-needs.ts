/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { diffWrites, guardWrites } from '../writers';
import { fileState } from './file-state';
import { requirementClosure } from './requirement-closure';
import { runSteps } from './run-steps';
import type { NeedsPlan, PresetWork } from './preset.type';

const planNeeds = ({ requirements }: CheckRecord, block: Uint8Array): NeedsPlan => {
  const work: PresetWork = { scratch: block.slice(), refused: [], handled: new Set() };
  runSteps(work, requirementClosure(requirements, { state: fileState(block), withWayThere: false }));
  const { completed } = fileState(work.scratch);
  return {
    writes: guardWrites(diffWrites(block, work.scratch)),
    refused: work.refused.filter(({ checkId }) => !completed.has(checkId)),
  };
};

export { planNeeds };
