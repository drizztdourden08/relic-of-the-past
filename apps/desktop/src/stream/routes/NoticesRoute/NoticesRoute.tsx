/* @layer renderer-app @kind component */
import { NoticePage } from '../../parts/NoticePage';
import { useStreamStore } from '../../store/useStreamStore';
import { NO_NOTICES } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';
import { useTimedNotices } from './behavior/useTimedNotices';

const NoticesRoute = ({ options }: RoutePageProps) => {
  const shown = useStreamStore((s) => s.slices.notices?.shown) ?? NO_NOTICES;
  const most = Number(options.max);
  const notices = useTimedNotices(shown, Number(options.seconds), most);

  return <NoticePage notices={notices} rows={most} />;
};

export { NoticesRoute };
