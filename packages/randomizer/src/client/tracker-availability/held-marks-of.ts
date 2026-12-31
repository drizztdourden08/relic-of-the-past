/* @layer bridge-wasm @kind logic */
import { heldBottles, heldGifts, heldHearts } from '../../placement-availability';
import type { TrackerReadingRequest } from './tracker-availability.type';

const heldMarksOf = ({ hearts, bottles, gifts = [] }: Pick<TrackerReadingRequest, 'hearts' | 'bottles' | 'gifts'>): string[] => [
  ...(hearts === undefined ? [] : [heldHearts.markOf(hearts)]),
  ...(bottles === undefined ? [] : [heldBottles.markOf(bottles)]),
  ...heldGifts.marksOf(gifts),
];

export { heldMarksOf };
