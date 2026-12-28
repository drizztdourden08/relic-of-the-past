/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useSpriteStudio } from './behavior/useSpriteStudio';
import type { SpriteStudioProps } from './SpriteStudio.type';
import { EditScreen } from './sub-components/EditScreen';
import { ListScreen } from './sub-components/ListScreen';
import { StudioDialogs } from './sub-components/StudioDialogs';
import './SpriteStudio.css';

const SpriteStudio = (props: SpriteStudioProps) => {
  const model = useSpriteStudio(props);
  const { view, gameArt } = model;
  const { pack } = view;
  const target = view.entry?.target;
  const game = target ? gameArt[target.id] : undefined;

  return (
    <Box className="sprite-studio">
      {view.editing && pack && target && game
        ? <EditScreen key={`${pack.id}/${target.id}`} model={model} pack={pack} target={target} game={game} />
        : <ListScreen model={model} />}
      <StudioDialogs model={model} />
    </Box>
  );
};

export { SpriteStudio };
