/* @layer renderer-hud @kind constants */
import type { Size } from '@rotp/hud';
import { EMPTY_VITALS } from '../HudNodeRenderer';
import type { HudNodeContent } from '../HudNodeRenderer';

const NOTICE_CONTENT: HudNodeContent = {
  vitals: EMPTY_VITALS,
  slots: {},
  glyph: () => null,
};

const NOTICE_VIEW: Size = { w: 256, h: 224 };

export { NOTICE_CONTENT, NOTICE_VIEW };
