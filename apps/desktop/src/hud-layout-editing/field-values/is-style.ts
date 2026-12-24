/* @layer renderer-components @kind logic */
import { isBag } from './is-bag';
import type { HudBoxStyle } from '@rotp/hud';

const isStyle = (value: unknown): value is HudBoxStyle => isBag(value);

export { isStyle };
