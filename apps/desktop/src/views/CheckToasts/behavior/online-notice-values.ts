/* @layer renderer-components @kind logic */
import type { OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { HudNoticeValues } from '@rotp/hud';
import { NOTICE_KIND_OF, NOTICE_TONE_OF } from '../CheckToasts.constants';

const onlineNoticeValues = (notice: OnlineNotice): HudNoticeValues => ({
  kind: NOTICE_KIND_OF[notice.kind],
  tone: NOTICE_TONE_OF[notice.kind] ?? 'plain',
  title: notice.parts.map((part) => part.text).join(''),
});

export { onlineNoticeValues };
