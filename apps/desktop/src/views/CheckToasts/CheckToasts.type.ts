/* @layer renderer-components @kind types */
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

export type { CheckMomentToastProps, CheckToastEntry, CheckToastsProps, FoundCheck, OnlineNoticeToastProps };
