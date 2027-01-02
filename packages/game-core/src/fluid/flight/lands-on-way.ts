/* @layer bridge-wasm @kind logic */
import { areasIn } from '../places/areas-in';
import type { Rect } from '../places/places.type';
import { FRAME_STEP } from './create-flight.constants';
import type { FlightFrame } from './flight.type';
import { viewAt } from './view-at';

const landUnder = ({ player }: FlightFrame, place: number): number => areasIn({ ...player, width: 1, height: 1 }, place)[0] ?? place;

const landsOnWay = (frames: readonly FlightFrame[], view: Rect, place: number): readonly number[] => {
  const last = frames.at(-1);
  if (last === undefined) return [];
  const target = landUnder(last, place), seen = frames.filter((_, at) => at % FRAME_STEP === 0).flatMap((frame) => areasIn(viewAt(frame, view), place));
  return [...new Set([place, ...seen])].filter((land) => land !== target).concat(target);
};

export { landsOnWay };
