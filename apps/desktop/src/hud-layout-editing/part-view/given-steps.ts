/* @layer renderer-components @kind logic */
import { fillInputs, readInputs } from '@rotp/hud';
import { partOf, starterGiven } from '../part-edits';
import { NOTHING_GIVEN } from './part-view.constants';
import { partUseAt } from './part-use-at';
import type { GivenInputs, HudPart, HudPartSpec } from '@rotp/hud';
import type { PartWanted } from './part-view.type';

const givenFor = (part: HudPart | null, own?: HudPartSpec['with']): GivenInputs =>
  (part && readInputs(part, starterGiven(part, own))) ?? NOTHING_GIVEN;

const givenSteps = ({ layout, name, path }: PartWanted): readonly GivenInputs[] => {
  const { parts } = layout;
  if (path.length === 0) return [givenFor(partOf(parts, name))];
  return path.reduce<readonly GivenInputs[]>((steps, place) => {
    const use = partUseAt(layout, place)?.element;
    const filled = fillInputs(use, steps.at(-1) ?? NOTHING_GIVEN) as HudPartSpec | undefined;
    return [...steps, givenFor(partOf(parts, use?.name ?? name), filled?.with)];
  }, [NOTHING_GIVEN]);
};

export { givenSteps };
