/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { useLayoutNotices } from '@app/hooks/useLayoutNotices';
import { ValueBox } from '@app/primitives/ValueBox';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { NoticeStack } from '@app/views/CheckToasts/sub-components/NoticeStack';
import type { DrawnNotice } from '@app/views/CheckToasts/sub-components/NoticeStack.type';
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
  const values = useMemo(() => ({ width, height, '--notice-item': item, '--notice-player': player }), [width, height, item, player]);

  return (
    <ValueBox className="game-layer__picture check-toasts" values={values}>
      {skin
        ? <NoticeStack skin={skin} notices={drawn} stay={TOAST_STAY_MS} onDismiss={DO_NOTHING} />
        : <NoticeList notices={toasts} />}
    </ValueBox>
  );
};

export { StreamToasts };
