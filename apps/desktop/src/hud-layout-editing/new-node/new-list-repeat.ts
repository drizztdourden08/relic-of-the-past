/* @layer renderer-components @kind logic */
import { newContainer } from './new-container';
import { newElement } from './new-element';
import type { HudElement, HudListName } from '@rotp/hud';

const newListRepeat = (from: HudListName): HudElement => newElement({
  type: 'repeat',
  list: { from },
  child: {
    ...newContainer('column'),
    padding: { top: 4, right: 4, bottom: 4, left: 4 },
    focus: { presses: [{ on: 'confirm', act: { do: 'pick' } }] },
    states: [{ if: 'focused', scale: 1.1 }],
    children: [newElement({ type: 'sprite', file: { from: 'data', name: 'item.picture' } })],
  },
});

export { newListRepeat };
