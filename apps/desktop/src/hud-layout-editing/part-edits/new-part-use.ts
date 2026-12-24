/* @layer renderer-components @kind logic */
import { newElement } from '../new-node';
import { partOf } from './part-of';
import { starterGiven } from './starter-given';
import type { HudElement, HudLayout } from '@rotp/hud';

const newPartUse = (parts: HudLayout['parts'], name: string): HudElement => {
  const given = starterGiven(partOf(parts, name));
  return newElement({ type: 'part', name, ...(given && { with: given }) });
};

export { newPartUse };
