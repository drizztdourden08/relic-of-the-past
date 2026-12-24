/* @layer renderer-components @kind logic */
import { newContainer } from './new-container';
import { newElement } from './new-element';
import { newText } from './new-text';
import type { HudElement } from '@rotp/hud';

const newHints = (): HudElement => newElement({
  type: 'repeat',
  list: { from: 'hints' },
  child: {
    ...newContainer('row'),
    align: 'center',
    gap: { x: 4 },
    padding: { top: 0, right: 8, bottom: 0, left: 0 },
    children: [
      { ...newElement({ type: 'glyph' }), size: { w: { px: 16 }, h: { px: 16 } } },
      newText('{item.name}'),
    ],
  },
});

export { newHints };
