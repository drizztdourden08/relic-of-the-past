/* @layer renderer-components @kind logic */
import { instantiatePreset } from '@rotp/hud';
import type { HudNode } from '@rotp/hud';
import { newElement } from './new-element';
import { placeholderChild } from './placeholder-child';

const newControls = (): HudNode => (
  instantiatePreset('controls-plate') ?? newElement({ type: 'controls', button: placeholderChild() })
);

export { newControls };
