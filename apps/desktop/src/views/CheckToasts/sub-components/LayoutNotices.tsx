/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { checkNoticeValues } from '../behavior/check-notice-values';
import { onlineNoticeValues } from '../behavior/online-notice-values';
import { NoticeStack } from './NoticeStack';
import type { DrawnNotice } from './NoticeStack.type';
import type { LayoutNoticesProps } from './LayoutNotices.type';

const LayoutNotices = ({ skin, checks, notices, run, onDismiss }: LayoutNoticesProps) => {
  const drawn: DrawnNotice[] = useMemo(() => [
    ...checks.filter(({ check }) => !check.statusOnly).map((entry) => ({ id: entry.id, values: checkNoticeValues(entry, run) })),
    ...notices.map(({ id, notice }) => ({ id, values: onlineNoticeValues(notice) })),
  ], [checks, notices, run]);

  return <NoticeStack skin={skin} notices={drawn} stay={skin.design.timing.stay} onDismiss={onDismiss} />;
};

export { LayoutNotices };
