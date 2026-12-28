/* @layer renderer-app @kind component */
import '@app/views/GameLayer/GameLayer.css';
import { DialogView } from '@app/views/DialogView';
import '@app/views/GameOverlay/GameOverlay.css';
import { PictureSpace } from '../../parts/PictureSpace';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';
import { boxShift } from './behavior/box-shift';

const DialogRoute = ({ options }: RoutePageProps) => {
  const frame = useStreamStore((s) => s.slices.dialog?.frame);
  if (!frame?.active) return null;

  return (
    <PictureSpace scale={Number(options.scale ?? 0)} shift={boxShift(frame)}>
      <DialogView />
    </PictureSpace>
  );
};

export { DialogRoute };
