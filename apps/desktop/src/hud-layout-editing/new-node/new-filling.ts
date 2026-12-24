/* @layer renderer-components @kind logic */
import { newElement } from './new-element';
import type { HudElement, HudElementSpec } from '@rotp/hud';

const newFilling = (spec: HudElementSpec): HudElement => ({ ...newElement(spec), size: { w: 'fill', h: 'fill' } });

export { newFilling };
