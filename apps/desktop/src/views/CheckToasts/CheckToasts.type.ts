/* @layer renderer-components @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RunContext } from '@rotp/game-data';
import type { ShownCheck } from '@app/stores/shown-toasts-store';

interface CheckToastsProps {
  width: number;
  height: number;
}

type CheckToastEntry = ShownCheck;

type FoundCheck = Omit<CheckToastEntry, 'more'>;

interface CheckMomentToastProps {
  moment: CheckToastEntry;
  run: RunContext;
}

interface OnlineNoticeToastProps {
  notice: { parts: readonly { text: string; tone?: string }[] };
}

type Translate = I18n['t'];

export type { CheckMomentToastProps, CheckToastEntry, CheckToastsProps, FoundCheck, OnlineNoticeToastProps, Translate };
