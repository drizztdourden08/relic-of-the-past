/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import { promptEdgeFilter } from './prompt-edge-filter';

const promptGlyphStyle = (height: number, stroke: string): CSSProperties => ({
  display: 'block', height, width: 'auto', filter: promptEdgeFilter(height, stroke),
});

export { promptGlyphStyle };
