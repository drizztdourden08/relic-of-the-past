/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { OnlineNoticeToastProps } from '@app/views/CheckToasts/CheckToasts.type';
import { OnlineNoticeToast } from '@app/views/CheckToasts/sub-components/OnlineNoticeToast';
import { PlayAreaNotice } from '@app/views/CheckToasts/sub-components/PlayAreaNotice';
import '@app/views/CheckToasts/CheckToasts.css';
import { TOAST_STAY_MS } from '../stream.constants';
import type { NoticeListProps } from '../stream.type';

const keepShown = (): void => undefined;

const NoticeList = ({ notices }: NoticeListProps) => {
  if (notices.length === 0) return null;

  return (
    <Box className="play-area-notices">
      {notices.map((notice) => (
        <PlayAreaNotice
          key={notice.id}
          duration={TOAST_STAY_MS}
          onDismiss={keepShown}
          item={{
            id: notice.id,
            label: notice.text,
            content: <OnlineNoticeToast notice={notice as unknown as OnlineNoticeToastProps['notice']} />,
          }}
        />
      ))}
    </Box>
  );
};

export { NoticeList };
