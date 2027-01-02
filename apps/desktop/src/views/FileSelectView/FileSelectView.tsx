/* @layer renderer-hud @kind component */
import { withPalette } from '@rotp/hud';
import { HudBox } from '@app/primitives/HudBox';
import { useFileSelectStore } from '@app/stores/file-select-store';
import { useMenuFade } from '../LayoutMenuView';
import { useFilesFeed } from './behavior/useFilesFeed';
import { useFilesLayout } from './behavior/useFilesLayout';
import { useNameKeyboard } from './behavior/useNameKeyboard';
import { FilesSession } from './sub-components/FilesSession';
import './FileSelectView.css';

const FileSelectView = () => {
  const layout = useFilesLayout();
  const { view, open } = useFileSelectStore();
  const files = layout && withPalette(layout).files;
  const shown = useNameKeyboard(files, view);
  useFilesFeed(files !== undefined && files !== null);
  const { drawn, session, style } = useMenuFade({ open: open && Boolean(files), enter: files?.enter, exit: files?.exit });

  if (!drawn || !files || !shown) return null;
  return (
    <HudBox layout="overlay" className="file-select-view" data-testid="file-select-view">
      <FilesSession key={`${layout.id}:${session}`} files={files} view={shown} open={open} fade={style} glyphPack={layout.glyphPack} />
    </HudBox>
  );
};

export { FileSelectView };
