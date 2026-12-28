/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useSpriteStudio } from './behavior/useSpriteStudio';
import type { SpriteStudioProps } from './SpriteStudio.type';
import { EditScreen } from './sub-components/EditScreen';
import { ExportPackDialog } from './sub-components/ExportPackDialog';
import { GamePreviewDialog } from './sub-components/GamePreviewDialog';
import { ListScreen } from './sub-components/ListScreen';
import { PackageDialog } from './sub-components/PackageDialog';
import './SpriteStudio.css';

const SpriteStudio = (props: SpriteStudioProps) => {
  const model = useSpriteStudio(props);
  const { host, entries, view, gameArt } = model;
  const { pack, dialog } = view;
  const target = view.entry?.target;
  const game = target ? gameArt[target.id] : undefined;

  return (
    <Box className="sprite-studio">
      {view.editing && pack && target && game
        ? <EditScreen key={`${pack.id}/${target.id}`} model={model} pack={pack} target={target} game={game} />
        : <ListScreen model={model} />}
      {dialog === 'export' && pack && <ExportPackDialog pack={pack} entries={entries} host={host} onClose={view.closeDialog} />}
      {dialog === 'package' && <PackageDialog entries={entries} host={host} onClose={view.closeDialog} />}
      {view.previewed && view.entry && (
        <GamePreviewDialog pack={view.previewed} entry={view.entry} startPreview={host.startPreview} onClose={view.closePreview} />
      )}
    </Box>
  );
};

export { SpriteStudio };
