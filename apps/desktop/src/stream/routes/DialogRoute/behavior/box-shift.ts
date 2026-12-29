/* @layer renderer-app @kind logic */
import { SCREEN_H, layoutBox } from '@rotp/game-data';
import type { DialogFrame } from '@rotp/game-data';
import { BOX_MARGIN_PX, PERCENT, PLAIN_BOX } from '../DialogRoute.constants';

const boxShift = ({ topleft, rows, messageWidth, messageRows }: DialogFrame): number => {
  const { y } = layoutBox(topleft, rows, { ...PLAIN_BOX, messageWidth, messageRows }).frame;
  return (-PERCENT * (y - BOX_MARGIN_PX)) / SCREEN_H;
};

export { boxShift };
