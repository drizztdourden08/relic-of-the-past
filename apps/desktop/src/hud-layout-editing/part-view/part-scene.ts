/* @layer renderer-components @kind logic */
import { placeOf } from '../layout-refs';
import { SCREEN_KEY, partFrame } from '../layout-roots';
import { isHudNode } from '../node-edits';
import { filledNode } from './filled-node';
import { givenSteps } from './given-steps';
import { listAround } from './list-around';
import { NOTHING_GIVEN } from './part-view.constants';
import { stageOfPlace } from './stage-of-place';
import type { HudPart } from '@rotp/hud';
import type { PartScene, PartWanted } from './part-view.type';

const partScene = (wanted: PartWanted, { node: own }: HudPart): PartScene | null => {
  if (!isHudNode(own)) return null;
  const { layout, path } = wanted;
  const steps = givenSteps(wanted);
  const node = filledNode(wanted, own, steps);
  const list = listAround(wanted, steps, node);
  const frame = partFrame(list ?? node);
  const place = placeOf(path[0]?.rootKey ?? SCREEN_KEY);
  const given = steps.at(-1) ?? NOTHING_GIVEN;
  return { ...stageOfPlace(layout, place, frame), frame, place, given, insideList: list !== null };
};

export { partScene };
