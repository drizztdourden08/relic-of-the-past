/* @layer renderer-components @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { CheckRecord, ItemId } from '@rotp/game-data';

interface CheckToastsProps {
  width: number;
  height: number;
}

interface CheckToastEntry {
  id: string;
  check: CheckRecord;
  paid?: ItemId;
}

interface OnlineNoticeToastProps {
  notice: { parts: readonly { text: string; tone?: string }[] };
}

type Translate = I18n['t'];

export type { CheckToastEntry, CheckToastsProps, OnlineNoticeToastProps, Translate };
