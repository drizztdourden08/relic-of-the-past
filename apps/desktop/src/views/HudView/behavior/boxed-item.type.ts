/* @layer renderer-hud @kind types */
import type { HudData } from '../../../hooks/hooks.type';

type ChosenItem = Pick<HudData, 'equippedY' | 'items' | 'bottles' | 'separateBottles'>;

export type { ChosenItem };
