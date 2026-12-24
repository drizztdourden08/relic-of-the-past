/* @layer renderer-hud @kind constants */
import type { Size } from '@rotp/hud';
import type { HudNodeContent } from '../HudNodeRenderer';

const NOTICE_CONTENT: HudNodeContent = {
  vitals: {
    healthCurrent: 0,
    healthCapacity: 0,
    heartMode: 'original',
    armor: 0,
    magic: 0,
    halfMagic: false,
    bombs: 0,
    maxBombs: 0,
    arrows: 0,
    maxArrows: 0,
    keys: 0,
    hasSilverArrows: false,
    rupees: 0,
    maxRupees: 0,
    showMaxInYellow: false,
  },
  slots: {},
  glyph: () => null,
};

const NOTICE_VIEW: Size = { w: 256, h: 224 };

export { NOTICE_CONTENT, NOTICE_VIEW };
