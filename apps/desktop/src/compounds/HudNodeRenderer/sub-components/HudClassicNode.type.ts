/* @layer renderer-hud @kind types */
import type { HudDrawnNodeProps } from './HudDrawnNode';

type HudClassicNodeProps = Omit<HudDrawnNodeProps, 'context'>;

export type { HudClassicNodeProps };
