/* @layer bridge-wasm @kind logic */
import { KIND } from '../../hd-ground/ground-kinds/ground-kinds.constants';
import type { GroundKinds } from '../../hd-ground/ground-kinds';
import { GREEN_KINDS, LAND_CLASS, LINE_SLACK_PX, MARK_CHANNELS, OPEN_GRASS, OPEN_KINDS, STANDING_KINDS } from './season-land.constants';
import type { LandDraft } from './season-land.type';

const layGrass = ({ width, height, marks }: LandDraft, { kinds }: GroundKinds): void => {
  const kindAt = (x: number, y: number): number => kinds[Math.min(height - 1, Math.max(0, y)) * width + Math.min(width - 1, Math.max(0, x))] ?? 0;
  const isNearGreen = (x: number, y: number): boolean =>
    [[LINE_SLACK_PX, 0], [-LINE_SLACK_PX, 0], [0, LINE_SLACK_PX], [0, -LINE_SLACK_PX]].some(([across = 0, down = 0]) => GREEN_KINDS.has(kindAt(x + across, y + down)));
  for (let cell = 0; cell < width * height; cell += 1) {
    const at = cell * MARK_CHANNELS, kind = kinds[cell] ?? 0;
    if (marks[at] !== LAND_CLASS.none || kind === KIND.none) continue;
    const isGreen = GREEN_KINDS.has(kind), isStanding = STANDING_KINDS.has(kind);
    if (isStanding) marks[at] = LAND_CLASS.standing;
    else if (isGreen || isNearGreen(cell % width, Math.floor(cell / width))) marks[at] = LAND_CLASS.grass;
    if (OPEN_KINDS.has(kind)) marks[at + 1] = OPEN_GRASS;
  }
};

export { layGrass };
