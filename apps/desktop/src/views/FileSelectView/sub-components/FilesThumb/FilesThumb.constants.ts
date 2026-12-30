/* @layer renderer-hud @kind constants */
import type { Size } from '@rotp/hud';
import type { FilesPageId } from '@app/file-select';
import { EMPTY_VITALS } from '../../../../compounds/HudNodeRenderer';
import type { HudNodeContent } from '../../../../compounds/HudNodeRenderer';

const THUMB_VIEW: Size = { w: 398, h: 224 };
const THUMB_SCALE = 0.4;
const THUMB_PAGE: FilesPageId = 'files';

const EMPTY_SLOT = { itemSprite: null, role: 'none', dimmed: true } as const;

const THUMB_CONTENT: HudNodeContent = {
  vitals: { ...EMPTY_VITALS, heartMode: 'smooth' },
  slots: { 1: EMPTY_SLOT, 2: EMPTY_SLOT, 3: EMPTY_SLOT, 4: EMPTY_SLOT, 5: EMPTY_SLOT, 6: EMPTY_SLOT, 7: EMPTY_SLOT, 8: EMPTY_SLOT },
  glyph: () => null,
};

export { THUMB_CONTENT, THUMB_PAGE, THUMB_SCALE, THUMB_VIEW };
