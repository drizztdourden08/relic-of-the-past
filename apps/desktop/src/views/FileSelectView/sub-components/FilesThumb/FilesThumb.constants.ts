/* @layer renderer-hud @kind constants */
import type { CSSProperties } from 'react';
import type { Size } from '@rotp/hud';
import type { FilesPageId } from '@app/file-select';
import type { HudNodeContent } from '../../../../compounds/HudNodeRenderer';

const THUMB_VIEW: Size = { w: 398, h: 224 };
const THUMB_SCALE = 0.4;
const THUMB_PAGE: FilesPageId = 'files';

const THUMB_BOX: CSSProperties = {
  position: 'relative', overflow: 'hidden', width: Math.floor(THUMB_VIEW.w * THUMB_SCALE), height: Math.floor(THUMB_VIEW.h * THUMB_SCALE),
};

const EMPTY_SLOT = { itemSprite: null, role: 'none', dimmed: true } as const;

const THUMB_CONTENT: HudNodeContent = {
  vitals: {
    healthCurrent: 0, healthCapacity: 0, heartMode: 'smooth', armor: 0, magic: 0, halfMagic: false, bombs: 0, maxBombs: 0, arrows: 0,
    maxArrows: 0, keys: 0, hasSilverArrows: false, rupees: 0, maxRupees: 0, showMaxInYellow: false,
  },
  slots: { 1: EMPTY_SLOT, 2: EMPTY_SLOT, 3: EMPTY_SLOT, 4: EMPTY_SLOT, 5: EMPTY_SLOT, 6: EMPTY_SLOT, 7: EMPTY_SLOT, 8: EMPTY_SLOT },
  glyph: () => null,
};

export { THUMB_BOX, THUMB_CONTENT, THUMB_PAGE, THUMB_SCALE, THUMB_VIEW };
