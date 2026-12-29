/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { usePhoneRoom } from '@app/studio';
import { useSpriteStudio } from './behavior/useSpriteStudio';
import type { SpriteStudioProps } from './SpriteStudio.type';
import { EditScreen } from './sub-components/EditScreen';
import { ListScreen } from './sub-components/ListScreen';
import { PhoneEditScreen } from './sub-components/PhoneEditScreen';
import { PhoneListScreen } from './sub-components/PhoneListScreen';
import { StudioDialogs } from './sub-components/StudioDialogs';
import './SpriteStudio.css';

const SpriteStudio = (props: SpriteStudioProps) => {
  const model = useSpriteStudio(props);
  const { view, gameArt } = model;
  const { pack } = view;
  const isPhone = usePhoneRoom();
  const List = isPhone ? PhoneListScreen : ListScreen;
  const Editor = isPhone ? PhoneEditScreen : EditScreen;
  const target = view.entry?.target;
  const game = target ? gameArt[target.id] : undefined;

  return (
    <Box className="sprite-studio" data-phone={isPhone || undefined}>
      {view.editing && pack && target && game
        ? <Editor key={`${pack.id}/${target.id}`} model={model} pack={pack} target={target} game={game} />
        : <List model={model} />}
      <StudioDialogs model={model} />
    </Box>
  );
};

export { SpriteStudio };
