/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import { GLYPH_SIZE } from '../../PauseText';

const frameStyle = (scale: number): CSSProperties =>
  ({ position: 'absolute', top: -GLYPH_SIZE * scale, left: 0, zIndex: 1, background: 'black' });

export { frameStyle };
