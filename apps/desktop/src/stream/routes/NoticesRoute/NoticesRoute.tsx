/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { NoticeList } from '../../parts/NoticeList';
import { useStreamStore } from '../../store/useStreamStore';
import { NO_NOTICES } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';
import { useTimedNotices } from './behavior/useTimedNotices';

const NoticesRoute = ({ options }: RoutePageProps) => {
  const shown = useStreamStore((s) => s.slices.notices?.shown) ?? NO_NOTICES;
  const notices = useTimedNotices(shown, Number(options.seconds), Number(options.max));

  return (
    <Box className="stream-list check-toasts">
      <NoticeList notices={notices} />
    </Box>
  );
};

export { NoticesRoute };
