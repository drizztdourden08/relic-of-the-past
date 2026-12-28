/* @layer renderer-app @kind logic */
import { EXIT_FAR_PX, EXIT_NEAR_PX, STAND_FIRST } from './hand-play.constants';
import type { ExitVisit } from './hand-play.type';
import { noStandText } from './no-stand-text';
import { otherQuarterText } from './other-quarter-text';
import { pixelGap } from './pixel-gap';

const crossRefusal = ({ live, quarter, exit }: ExitVisit): string | null => {
  const gap = exit.standPosition === null ? null : pixelGap(live.report.world, exit.standPosition);
  const isBeside = gap !== null && gap <= EXIT_NEAR_PX;
  if (quarter.screen !== live.screen && !isBeside) return otherQuarterText(live, quarter);
  if (gap === null) return noStandText(exit);
  return gap > EXIT_FAR_PX ? STAND_FIRST : null;
};

export { crossRefusal };
