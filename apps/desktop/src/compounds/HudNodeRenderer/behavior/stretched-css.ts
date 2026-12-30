/* @layer renderer-hud @kind logic */
import { HUD_ART, resolveValue } from '@rotp/hud';
import type { HudStretched } from '@rotp/hud';
import { isGameArt } from '@app/hud/game-art';
import { pictureUrl } from '@app/hud/picture-url';
import { NO_EDGES } from './stretched-css.constants';
import type { StretchedCss } from './stretched-css.type';
import type { StyleScope } from './hud-node-style.type';

const stretchedCss = (picture: HudStretched, scope: StyleScope, unit: number): StretchedCss => {
  const { file, zoom = 1, repeat } = picture;
  const { w = 1, h = 1, edges = NO_EDGES } = HUD_ART[file] ?? {};
  const size = resolveValue(zoom, scope) * unit;
  const slices = edges.map((edge, side) => `${(edge / (side % 2 === 0 ? h : w)) * 100}%`).join(' ');
  const widths = edges.map((edge) => `${Math.round(edge * size)}px`).join(' ');
  const image = `url("${pictureUrl(file, '')}")`;
  const tail = repeat ? 'round' : 'stretch';
  return {
    drawn: {
      borderStyle: 'solid', borderColor: 'transparent', borderWidth: widths, boxSizing: 'border-box',
      borderImage: `${image} ${slices} fill / ${widths} ${tail}`,
      ...(isGameArt(file) ? { imageRendering: 'pixelated' } : {}),
    },
    mask: { WebkitMaskBoxImage: `${image} ${slices} fill / ${widths} ${tail}` },
  };
};

export { stretchedCss };
