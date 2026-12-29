/* @layer renderer-hud @kind logic */
import { DOORS } from './draw-doorway.constants';
import type { MapDoorway, MapLook } from '../HudMap.type';

const drawDoorway = (ctx: CanvasRenderingContext2D, { kind, along }: MapDoorway, look: MapLook): void => DOORS[kind](ctx, look, along);

export { drawDoorway };
