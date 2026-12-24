/* @layer renderer-components @kind component */
import { SpriteSheetViewer } from '../../../../packs/character/compounds/SpriteSheetViewer';
import { readCharacterPack } from '../../behavior/read-character-pack';
import { usePackRead } from '../../behavior/usePackRead';
import { ContentsStatus } from '../ContentsStatus';
import type { PackKindProps } from '../../PackContents.type';

const CharacterContents = (props: PackKindProps) => {
  const { source, words } = props;
  const { data, failure } = usePackRead(source, readCharacterPack);

  if (!data) return <ContentsStatus failure={failure} words={words} />;
  return <SpriteSheetViewer sheet={data} labels={words.character} />;
};

export { CharacterContents };
