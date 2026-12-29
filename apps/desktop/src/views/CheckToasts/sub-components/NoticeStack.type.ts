/* @layer renderer-components @kind types */
import type { HudNoticeValues } from '@rotp/hud';
import type { LayoutNoticeSkin } from '@app/hooks/hooks.type';

interface DrawnNotice {
  id: string;
  values: HudNoticeValues;
}

interface NoticeStackProps {
  skin: LayoutNoticeSkin;
  notices: readonly DrawnNotice[];
  stay: number;
  onDismiss: (id: string) => void;
}

export type { DrawnNotice, NoticeStackProps };
