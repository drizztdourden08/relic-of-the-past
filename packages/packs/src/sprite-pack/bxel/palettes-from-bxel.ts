/* @layer shared-storage @kind logic */
import type { BxelLink } from './bxel-link.type';
import type { BxelArt, ReadBxel } from './bxel.type';

const palettesFromBxel = ({ swatches }: ReadBxel, { palettes }: BxelLink, before: BxelArt['palettes']): Record<string, string[]> => {
  const changed: Record<string, string[]> = {};
  for (const { palette, first, swatches: sent } of palettes) {
    const colors = [...before[palette] ?? []];
    sent.forEach((id, at) => {
      const rgb = swatches.find((swatch) => swatch.id === id)?.rgb;
      const place = first + at - 1;
      if (!rgb || rgb === colors[place]?.toLowerCase()) return;
      colors[place] = rgb;
      changed[palette] = colors;
    });
  }
  return changed;
};

export { palettesFromBxel };
