/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import { HUD_ART, resolveValue } from '@rotp/hud';
import type { HudTexture } from '@rotp/hud';
import { isGameArt } from '@app/hud/game-art';
import { pictureUrl } from '@app/hud/picture-url';
import type { StyleScope } from './hud-node-style.type';

const textureCss = (texture: HudTexture, scope: StyleScope, unit: number): CSSProperties => {
  const { file, zoom = 1, opacity = 1, blend } = texture;
  const { w = 1, h = 1 } = HUD_ART[file] ?? {};
  const size = resolveValue(zoom, scope) * unit;
  return {
    backgroundImage: `url("${pictureUrl(file, '')}")`,
    ...(isGameArt(file) ? { imageRendering: 'pixelated' } : {}),
    backgroundSize: `${w * size}px ${h * size}px`,
    opacity: resolveValue(opacity, scope),
    mixBlendMode: blend,
  };
};

export { textureCss };
