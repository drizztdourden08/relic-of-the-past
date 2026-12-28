/* @layer renderer-app @kind component */
import '@app/views/GameLayer/GameLayer.css';
import { DialogView } from '@app/views/DialogView';
import '@app/views/GameOverlay/GameOverlay.css';
import { PictureSpace } from '../../parts/PictureSpace';
import { useStreamStore } from '../../store/useStreamStore';
import type { RoutePageProps } from '../../stream.type';

const DialogRoute = ({ options }: RoutePageProps) => {
  const active = useStreamStore((s) => s.slices.dialog?.frame?.active ?? false);
  if (!active) return null;

  return (
    <PictureSpace scale={Number(options.scale ?? 0)} anchor="bottom">
      <DialogView />
    </PictureSpace>
  );
};

export { DialogRoute };
