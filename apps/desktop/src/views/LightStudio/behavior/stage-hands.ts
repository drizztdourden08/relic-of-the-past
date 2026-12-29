/* @layer renderer-components @kind logic */
import type { StageTool } from '@app/stores/light-stage-store';
import { groundHands } from './ground-hands';
import { lampHands } from './lamp-hands';
import { objectHands } from './object-hands';
import { outlineHands } from './outline-hands';
import { selectHands } from './select-hands';
import type { StageToolHands } from './stage-tool.type';
import { tilesHands } from './tiles-hands';

const stageHands: Readonly<Record<StageTool, StageToolHands>> = {
  select: selectHands, object: objectHands, tiles: tilesHands, outline: outlineHands, ground: groundHands, lamp: lampHands,
};

export { stageHands };
