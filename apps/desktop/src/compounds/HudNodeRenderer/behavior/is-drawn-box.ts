/* @layer renderer-hud @kind logic */
import type { HudBoxStyle } from '@rotp/hud';

const isDrawnBox = ({ background, border, frame, texture }: HudBoxStyle): boolean =>
  [background, border, frame, texture].some((part) => part !== undefined);

export { isDrawnBox };
