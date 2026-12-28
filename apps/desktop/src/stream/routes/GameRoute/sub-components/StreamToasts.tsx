/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useLayoutNotices } from '@app/hooks/useLayoutNotices';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { NoticeStack } from '@app/views/CheckToasts/sub-components/NoticeStack';
import type { DrawnNotice } from '@app/views/CheckToasts/sub-components/NoticeStack.type';
import '@app/views/CheckToasts/CheckToasts.css';
import { NoticeList } from '../../../parts/NoticeList';
import { useStreamStore } from '../../../store/useStreamStore';
import { DO_NOTHING, NO_NOTICES, TOAST_STAY_MS } from '../../../stream.constants';
import type { PictureSize } from '../GameRoute.type';

const StreamToasts = ({ width, height }: PictureSize) => {
  const toasts = useStreamStore((s) => s.slices.overlays?.toasts) ?? NO_NOTICES;
  const item = useDialogSettingsStore((s) => s.highlightPrimary);
  const player = useDialogSettingsStore((s) => s.highlightSecondary);
  const skin = useLayoutNotices(height);
  const drawn: DrawnNotice[] = useMemo(
    () => toasts.flatMap(({ id, values }) => (values ? [{ id, values }] : [])),
    [toasts],
  );
  const style = useMemo(
    () => ({ width, height, '--notice-item': item, '--notice-player': player }) as CSSProperties,
    [width, height, item, player],
  );

  return (
    <Box className="game-layer__picture check-toasts" style={style}>
      {skin
        ? <NoticeStack skin={skin} notices={drawn} stay={TOAST_STAY_MS} onDismiss={DO_NOTHING} />
        : <NoticeList notices={toasts} />}
    </Box>
  );
};

export { StreamToasts };
