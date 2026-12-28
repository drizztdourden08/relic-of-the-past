/* @layer renderer-app @kind logic */
import { layoutBox } from '@rotp/game-data';
import type { DialogFrame } from '@rotp/game-data';
import { CANVAS_HEIGHT } from '@app/views/GameLayer/GameLayer.constants';
import { BUFFER_OVERSAMPLE } from '@app/hooks/use-canvas-fit.constants';

const PLAIN_BOX = { mode: 'native', fontScale: 1, padX: 0, padY: 0 } as const;

const boxSide = ({ topleft, rows }: DialogFrame): 'top' | 'bottom' => {
  const { y, h } = layoutBox(topleft, rows, PLAIN_BOX).frame;
  return y + h / 2 < CANVAS_HEIGHT / BUFFER_OVERSAMPLE / 2 ? 'top' : 'bottom';
};

export { boxSide };
