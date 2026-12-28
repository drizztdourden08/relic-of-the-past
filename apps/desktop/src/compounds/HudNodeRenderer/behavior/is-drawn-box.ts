/* @layer renderer-hud @kind logic */
import type { HudBoxStyle } from '@rotp/hud';

const isDrawnBox = ({ background, border, frame }: HudBoxStyle): boolean =>
  background !== undefined || border !== undefined || frame !== undefined;

export { isDrawnBox };
