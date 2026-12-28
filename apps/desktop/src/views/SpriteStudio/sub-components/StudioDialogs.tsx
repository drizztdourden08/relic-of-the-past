/* @layer renderer-components @kind component */
import type { StudioScreenProps } from '../behavior/studio-model.type';
import { ExportPackDialog } from './ExportPackDialog';
import { GamePreviewDialog } from './GamePreviewDialog';
import { PackageDialog } from './PackageDialog';

const StudioDialogs = ({ model }: StudioScreenProps) => {
  const { host, entries, view } = model;
  const { pack, dialog } = view;

  return (
    <>
      {dialog === 'export' && pack && <ExportPackDialog pack={pack} entries={entries} host={host} onClose={view.closeDialog} />}
      {dialog === 'package' && <PackageDialog entries={entries} host={host} onClose={view.closeDialog} />}
      {view.previewed && view.entry && (
        <GamePreviewDialog pack={view.previewed} entry={view.entry} startPreview={host.startPreview} onClose={view.closePreview} />
      )}
    </>
  );
};

export { StudioDialogs };
