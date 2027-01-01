/* @layer renderer-hud @kind component */
import { withPalette } from '@rotp/hud';
import { layoutWithPage } from '@app/file-select';
import { HudBox } from '@app/primitives/HudBox';
import { useFileSelectStore } from '@app/stores/file-select-store';
import { useMemo } from 'react';
import { useFilesFeed } from './behavior/useFilesFeed';
import { useFilesLayout } from './behavior/useFilesLayout';
import { useNameKeyboard } from './behavior/useNameKeyboard';
import { FilesSession } from './sub-components/FilesSession';
import './FileSelectView.css';

const FileSelectView = () => {
  const look = useFilesLayout();
  const { view, open } = useFileSelectStore();
  const layout = look && view ? layoutWithPage(look, view.page) : look;
  const files = useMemo(() => layout && withPalette(layout).files, [layout]);
  const shown = useNameKeyboard(files, view);
  useFilesFeed(files !== undefined && files !== null);
  if (!open || !layout || !files || !shown) return null;
  return (
    <HudBox layout="overlay" className="file-select-view" data-testid="file-select-view">
      <FilesSession key={layout.id} files={files} view={shown} open={open} fade={{}} glyphPack={layout.glyphPack} />
    </HudBox>
  );
};

export { FileSelectView };
