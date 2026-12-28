/* @layer renderer-components @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { CheckRecord, ItemId, RunContext } from '@rotp/game-data';
import type { OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';

interface CheckToastsProps {
  width: number;
  height: number;
}

interface FoundCheck {
  id: string;
  check: CheckRecord;
  paid?: ItemId;
  at: number;
}

interface CheckToastEntry extends FoundCheck {
  more: readonly CheckRecord[];
}

interface CheckMomentToastProps {
  moment: CheckToastEntry;
  run: RunContext;
}

interface OnlineNoticeToastProps {
  notice: OnlineNotice;
}

type Translate = I18n['t'];

export type { CheckMomentToastProps, CheckToastEntry, CheckToastsProps, FoundCheck, OnlineNoticeToastProps, Translate };
