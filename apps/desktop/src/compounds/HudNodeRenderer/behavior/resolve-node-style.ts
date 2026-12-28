/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import type { HudNode } from '@rotp/hud';
import { filterCss } from './filter-css';
import type { StyleScope } from './hud-node-style.type';
import { plateStyle } from './plate-style';
import { styleToCss } from './style-to-css';

const resolveNodeStyle = (
  node: HudNode, scope: StyleScope, units: { plate: number; art: number },
): CSSProperties => {
  const css = styleToCss(plateStyle(node), scope, units.plate);
  const filter = filterCss(node, scope, units.art);
  return filter ? { ...css, filter } : css;
};

export { resolveNodeStyle };
