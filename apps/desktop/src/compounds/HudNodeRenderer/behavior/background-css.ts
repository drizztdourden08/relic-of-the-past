/* @layer renderer-hud @kind logic */
import { paintToCss } from './paint-to-css';
import type { CSSProperties } from 'react';
import type { Paint } from '@rotp/hud';
import type { StyleScope } from './hud-node-style.type';

const backgroundCss = (paint: Paint | undefined, scope: StyleScope): CSSProperties => {
  const css = paintToCss(paint, scope);
  if (css === undefined) return {};
  if (typeof paint === 'object' && 'image' in paint) {
    return {
      backgroundImage: css,
      backgroundRepeat: paint.repeat === 'none' || paint.repeat === undefined ? 'no-repeat' : paint.repeat,
      backgroundSize: paint.size === 'tile' || paint.size === undefined ? 'auto' : paint.size,
    };
  }
  return { background: css };
};

export { backgroundCss };
