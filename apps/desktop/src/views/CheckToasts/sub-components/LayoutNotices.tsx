/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { inGameLanguage } from '@app/shell/game-locale';
import { checkNoticeValues } from '../behavior/check-notice-values';
import { inShownOrder } from '../behavior/in-shown-order';
import { onlineNoticeValues } from '../behavior/online-notice-values';
import { NoticeStack } from './NoticeStack';
import type { DrawnNotice } from './NoticeStack.type';
import type { LayoutNoticesProps } from './LayoutNotices.type';

const LayoutNotices = ({ skin, checks, notices, shown, run, onDismiss }: LayoutNoticesProps) => {
  const drawn: DrawnNotice[] = useMemo(() => inShownOrder([
    ...checks.map((entry) => ({ id: entry.id, values: inGameLanguage(() => checkNoticeValues(entry, run)) })),
    ...notices.map(({ id, notice }) => ({ id, values: onlineNoticeValues(notice) })),
  ], shown), [checks, notices, shown, run]);

  return <NoticeStack skin={skin} notices={drawn} stay={skin.design.timing.stay} onDismiss={onDismiss} />;
};

export { LayoutNotices };
