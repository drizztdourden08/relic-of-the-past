/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import type { HudBoxStyle } from '@rotp/hud';
import { filterCss } from './filter-css';
import type { StyleScope } from './hud-node-style.type';
import { styleToCss } from './style-to-css';

const resolveNodeStyle = (style: HudBoxStyle | undefined, scope: StyleScope, unit = 1): CSSProperties => {
  const css = styleToCss(style, scope, unit);
  const filter = filterCss(style, scope);
  return filter ? { ...css, filter } : css;
};

export { resolveNodeStyle };
