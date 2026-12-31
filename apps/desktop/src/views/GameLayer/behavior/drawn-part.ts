/* @layer renderer-components @kind logic */
import type { WaterScene } from '@rotp/game-core';
import type { ViewportInfo } from '@app/game';

const drawnPart = ({ blackLeft, blackTop, blackRight, blackBottom }: ViewportInfo, { width, height }: { width: number; height: number }): WaterScene['drawnBox'] =>
  [blackLeft, blackTop, width - blackRight, height - blackBottom];

export { drawnPart };
