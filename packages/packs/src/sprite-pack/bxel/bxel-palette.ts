/* @layer shared-storage @kind logic */
import { bxelId } from './bxel-id';
import type { BxelLinkPalette } from './bxel-link.type';
import { BXEL_PALETTE_CAP } from './bxel.constants';
import type { BxelArt, SlotSpan } from './bxel.type';

const NO_COLOR = '#000000';

const bxelPalette = (name: string, palettes: BxelArt['palettes'], spans: readonly SlotSpan[]) => {
  const links: BxelLinkPalette[] = spans.map(({ palette, first, count }) => ({
    palette, first, swatches: Array.from({ length: count }, () => bxelId('swatch')),
  }));
  const colors = links.flatMap(({ palette, first, swatches }, group) => swatches.map((id, at) => ({
    id,
    kind: 'color',
    rgb: (palettes[palette]?.[first + at - 1] ?? NO_COLOR).toLowerCase(),
    name: `Color ${group + 1}-${first + at}`,
  })));
  const slots = [{ id: bxelId('swatch'), kind: 'transparent' }, ...colors];
  return { links, palette: { id: bxelId('palette'), name, cap: BXEL_PALETTE_CAP, transparent: true, ramps: [], slots } };
};

export { bxelPalette };
